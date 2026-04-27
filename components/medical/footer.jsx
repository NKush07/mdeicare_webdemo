'use client'

import { motion } from 'framer-motion'
import { Stethoscope, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()
  const scroll = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 70
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500">
                <Stethoscope className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">MediCare</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Dr. Sarah Mitchell delivers compassionate, evidence-based healthcare to families in your community.
            </p>
            <div className="flex gap-3 mt-5">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="h-9 w-9 grid place-items-center rounded-full bg-slate-800 hover:bg-blue-600 transition-colors" aria-label="social">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[['#home','Home'],['#about','About'],['#services','Services'],['#testimonials','Testimonials'],['#contact','Contact']].map(([href, label]) => (
                <li key={href}>
                  <a href={href} onClick={(e) => scroll(e, href)} className="hover:text-blue-400 transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Family Medicine</li>
              <li>Preventive Care</li>
              <li>Cardiology Consults</li>
              <li>Pediatric Care</li>
              <li>Women's Health</li>
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-blue-400" /> 123 Wellness Ave, Suite 400<br/>San Francisco, CA 94102</li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-blue-400" /> +1 (555) 123-4567</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-blue-400" /> hello@medicare-clinic.com</li>
            </ul>
          </motion.div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {year} MediCare Clinic. All rights reserved.</p>
          <p>Designed with care for patients, by patients.</p>
        </div>
      </div>
    </footer>
  )
}
