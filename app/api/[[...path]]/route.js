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

    if (route === '/download') {
      return await streamSourceZip()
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

// Build a zip of the project source on-the-fly
async function streamSourceZip() {
  const root = process.cwd()
  const include = ['app', 'components', 'lib', 'public', 'tailwind.config.js', 'postcss.config.js', 'package.json', 'next.config.js', 'jsconfig.json', 'README.md']
  const skipDirs = new Set(['node_modules', '.next', '.git', 'tests', '__pycache__'])

  const chunks = []
  const archive = archiver('zip', { zlib: { level: 9 } })

  const collectDone = new Promise((resolve, reject) => {
    archive.on('data', (c) => chunks.push(c))
    archive.on('error', reject)
    archive.on('end', resolve)
  })

  const addPath = (rel) => {
    const abs = path.join(root, rel)
    if (!fs.existsSync(abs)) return
    const stat = fs.statSync(abs)
    if (stat.isDirectory()) {
      archive.directory(abs, rel, (entry) => {
        const parts = entry.name.split(path.sep)
        for (const p of parts) if (skipDirs.has(p)) return false
        return entry
      })
    } else {
      archive.file(abs, { name: rel })
    }
  }

  // README with instructions
  const readme = `# MediCare — Modern Medical Website

A responsive, animated medical website built with **Next.js (App Router)**, **Tailwind CSS**, **Framer Motion**, and **shadcn/ui**.

## Features
- Hero, About, Services, Testimonials, Contact, Footer
- Contact form with validation + API route (MongoDB)
- WhatsApp floating button
- Dark / light mode toggle
- SEO metadata, responsive, accessible

## Run locally
\`\`\`bash
yarn install
# set env vars in .env
# MONGO_URL=mongodb://localhost:27017
# DB_NAME=medcare_db
yarn dev
\`\`\`
Open http://localhost:3000

## Tech
- Next.js 14 (App Router)
- Tailwind CSS 3
- Framer Motion 11
- shadcn/ui + lucide-react
- MongoDB
`
  archive.append(readme, { name: 'README.md' })

  for (const p of include) addPath(p)

  await archive.finalize()
  await collectDone

  const buf = Buffer.concat(chunks)
  return new NextResponse(buf, {
    status: 200,
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': 'attachment; filename="medcare-source.zip"',
      'Content-Length': String(buf.length),
    },
  })
}
