import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'
import archiver from 'archiver'
import fs from 'fs'
import path from 'path'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

let cachedClient = null
async function getDb() {
  if (!cachedClient) {
    cachedClient = new MongoClient(process.env.MONGO_URL)
    await cachedClient.connect()
  }
  return cachedClient.db(process.env.DB_NAME || 'medcare_db')
}

function resolveRoute(params) {
  const segments = params?.path || []
  return '/' + segments.join('/')
}

export async function GET(request, { params }) {
  const route = resolveRoute(params)
  try {
    if (route === '/' || route === '/health') {
      return NextResponse.json({ ok: true, service: 'medcare-api', time: new Date().toISOString() })
    }


    if (route === '/contacts') {
      const db = await getDb()
      const items = await db.collection('contacts').find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(100).toArray()
      return NextResponse.json({ items })
    }

    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  } catch (err) {
    console.error('GET error', err)
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 })
  }
}

export async function POST(request, { params }) {
  const route = resolveRoute(params)
  try {
    if (route === '/contact') {
      const body = await request.json()
      const { name, email, phone, message } = body || {}

      // Validation
      const errors = {}
      if (!name || String(name).trim().length < 2) errors.name = 'Invalid name'
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Invalid email'
      if (!phone || !/^[+\d\s\-()]{7,}$/.test(phone)) errors.phone = 'Invalid phone'
      if (!message || String(message).trim().length < 10) errors.message = 'Message too short'
      if (Object.keys(errors).length) {
        return NextResponse.json({ error: 'Validation failed', errors }, { status: 400 })
      }

      const doc = {
        id: uuidv4(),
        name: String(name).trim(),
        email: String(email).trim().toLowerCase(),
        phone: String(phone).trim(),
        message: String(message).trim(),
        createdAt: new Date().toISOString(),
      }
      try {
        const db = await getDb()
        await db.collection('contacts').insertOne(doc)
      } catch (dbErr) {
        console.warn('DB insert skipped:', dbErr.message)
      }
      return NextResponse.json({ ok: true, id: doc.id, message: 'Your message has been received.' })
    }

    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  } catch (err) {
    console.error('POST error', err)
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 })
  }
}
