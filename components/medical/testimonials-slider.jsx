'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Emily Carter',
    role: 'Patient for 3 years',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&auto=format',
    text: "Dr. Mitchell genuinely listens. She took the time to understand my family's history and built a preventive plan that's been life-changing. The clinic feels modern, calm, and incredibly organized.",
    rating: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'Annual wellness patient',
    avatar: 'https://images.unsplash.com/photo-1612636321938-2a60d4febfae?w=200&h=200&fit=crop&auto=format',
    text: "I've never experienced healthcare this seamless. Booking is effortless, and Dr. Mitchell's guidance helped me reverse pre-diabetes through diet and lifestyle changes. Highly recommended.",
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'New mom',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&auto=format',
    text: "As a first-time mother, I had endless questions. Dr. Mitchell answered every single one with patience and warmth. She's become our trusted family physician.",
    rating: 5,
  },
  {
    name: 'David Kim',
    role: 'Cardiology follow-up',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format',
    text: "After my scare last year, finding Dr. Mitchell was a turning point. Her clear explanations and proactive follow-ups gave me back my confidence and my health.",
    rating: 5,
  },
]

export default function TestimonialsSlider() {
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(0)

  const go = (d) => {
    setDir(d)
    setIdx((i) => (i + d + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  useEffect(() => {
    const t = setInterval(() => { setDir(1); setIdx((i) => (i + 1) % TESTIMONIALS.length) }, 6000)
    return () => clearInterval(t)
  }, [])

  const t = TESTIMONIALS[idx]

  const variants = {
    enter: (d) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d) => ({ x: d > 0 ? -60 : 60, opacity: 0 }),
  }

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="relative bg-white dark:bg-slate-800 rounded-3xl shadow-xl ring-1 ring-slate-200 dark:ring-slate-700 p-8 md:p-14 overflow-hidden">
        <Quote className="absolute top-6 right-6 h-20 w-20 md:h-28 md:w-28 text-blue-100 dark:text-slate-700" />
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={idx}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            className="relative"
          >
            <div className="flex gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-lg md:text-xl leading-relaxed text-slate-700 dark:text-slate-200 font-medium mb-8">
              “{t.text}”
            </p>
            <div className="flex items-center gap-4">
              <img src={t.avatar} alt={t.name} className="h-14 w-14 rounded-full object-cover ring-2 ring-blue-100 dark:ring-slate-700" />
              <div>
                <div className="font-semibold text-slate-900 dark:text-white">{t.name}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">{t.role}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between mt-6">
        <div className="flex gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDir(i > idx ? 1 : -1); setIdx(i) }}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-2 rounded-full transition-all ${i === idx ? 'w-8 bg-blue-600' : 'w-2 bg-slate-300 dark:bg-slate-600'}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => go(-1)} aria-label="Previous" className="h-10 w-10 grid place-items-center rounded-full bg-white dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-700 hover:bg-blue-50 dark:hover:bg-slate-700 transition">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button onClick={() => go(1)} aria-label="Next" className="h-10 w-10 grid place-items-center rounded-full bg-blue-600 text-white hover:bg-blue-700 transition">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
