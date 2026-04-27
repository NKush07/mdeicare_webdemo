'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

const PHONE = '15551234567'
const MSG = encodeURIComponent("Hi Dr. Mitchell, I'd like to book an appointment.")

export default function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${PHONE}?text=${MSG}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" />
      <div className="relative flex items-center justify-center h-14 w-14 md:h-16 md:w-16 rounded-full bg-green-500 text-white shadow-2xl shadow-green-500/40 hover:bg-green-600 transition-colors">
        <MessageCircle className="h-7 w-7 md:h-8 md:w-8" fill="currentColor" />
      </div>
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-medium px-4 py-2 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
        Chat with us
      </span>
    </motion.a>
  )
}
