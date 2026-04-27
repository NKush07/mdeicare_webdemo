'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import {
  Stethoscope, HeartPulse, Baby, Brain, Activity, ShieldCheck,
  Award, GraduationCap, CalendarCheck, Clock, Users, Star, ArrowRight,
  Phone, Mail, MapPin, Download, Sparkles,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import Navbar from '@/components/medical/navbar'
import Footer from '@/components/medical/footer'
import WhatsAppButton from '@/components/medical/whatsapp-button'
import TestimonialsSlider from '@/components/medical/testimonials-slider'
import ContactForm from '@/components/medical/contact-form'

const HERO_IMG = 'https://images.pexels.com/photos/32115957/pexels-photo-32115957.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
const ABOUT_IMG = 'https://images.pexels.com/photos/8460157/pexels-photo-8460157.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'

const SERVICES = [
  { icon: HeartPulse, title: 'Cardiology Consults', desc: 'Heart-health screening, blood-pressure management, and lifestyle cardiology coaching.', color: 'from-rose-500 to-pink-500' },
  { icon: ShieldCheck, title: 'Preventive Care', desc: 'Annual wellness exams, immunizations, and personalized health-risk assessments.', color: 'from-emerald-500 to-teal-500' },
  { icon: Baby, title: 'Pediatric Care', desc: 'Growth tracking, childhood vaccines, and compassionate care from infancy through teen years.', color: 'from-amber-500 to-orange-500' },
  { icon: Brain, title: 'Mental Wellness', desc: 'Stress, anxiety, and sleep support — short-term counseling and trusted referrals.', color: 'from-violet-500 to-purple-500' },
  { icon: Activity, title: 'Chronic Disease Mgmt', desc: 'Diabetes, hypertension & cholesterol — data-driven care that adapts to your life.', color: 'from-blue-500 to-cyan-500' },
  { icon: Stethoscope, title: 'Family Medicine', desc: 'One trusted doctor for every member of your family, across every stage of life.', color: 'from-indigo-500 to-blue-500' },
]

const STATS = [
  { n: '15+', label: 'Years Experience', icon: Award },
  { n: '8,000+', label: 'Happy Patients', icon: Users },
  { n: '4.9', label: 'Patient Rating', icon: Star },
  { n: '24/7', label: 'Support', icon: Clock },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 80])

  const scroll = (href) => {
    const el = document.querySelector(href)
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 70
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <section id="home" ref={ref} className="relative pt-28 md:pt-32 pb-16 md:pb-24 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-white to-emerald-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />
      <div className="absolute top-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-blue-300/30 dark:bg-blue-900/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-emerald-300/30 dark:bg-emerald-900/20 blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-4 py-1.5 text-sm font-medium mb-5">
              <Sparkles className="h-4 w-4" /> Board-certified • Accepting new patients
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Healthcare that <span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">listens.</span>
              <br />Care that <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">heals.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              Meet Dr. Sarah Mitchell — a compassionate family physician combining 15+ years of clinical experience with modern, patient-first care. Book online in under 60 seconds.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => scroll('#contact')} size="lg" className="h-12 px-7 text-base bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white shadow-lg shadow-blue-500/25">
                <CalendarCheck className="mr-2 h-5 w-5" /> Book Appointment
              </Button>
              <Button onClick={() => scroll('#services')} size="lg" variant="outline" className="h-12 px-7 text-base border-slate-300 dark:border-slate-700">
                Explore Services <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-10 grid grid-cols-4 gap-2 max-w-lg">
              {STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">{s.n}</div>
                  <div className="text-[10px] md:text-xs text-slate-500 dark:text-slate-400 mt-1">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div style={{ y }} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: 'easeOut' }} className="relative">
            <div className="relative aspect-[4/5] max-w-md mx-auto">
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/30 to-emerald-500/30 rounded-[2rem] blur-2xl" />
              <img src={HERO_IMG} alt="Dr. Sarah Mitchell" className="relative w-full h-full object-cover rounded-[2rem] shadow-2xl" />
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }} className="absolute -left-4 md:-left-10 top-10 bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-4 flex items-center gap-3 ring-1 ring-slate-200 dark:ring-slate-700">
                <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-900/40 grid place-items-center">
                  <HeartPulse className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Pulse</div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">72 BPM · Healthy</div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 }} className="absolute -right-4 md:-right-8 bottom-10 bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-4 ring-1 ring-slate-200 dark:ring-slate-700">
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />)}
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">4.9 / 5</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">2,400+ reviews</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function About() {
  const credentials = [
    { icon: GraduationCap, title: 'MD, Stanford University', desc: 'Distinguished medical graduate, 2008' },
    { icon: Award, title: 'Board-Certified Physician', desc: 'American Board of Family Medicine' },
    { icon: Users, title: '8,000+ Patients Served', desc: 'Across 15 years of clinical practice' },
    { icon: HeartPulse, title: 'Preventive Care Specialist', desc: 'Advanced training in lifestyle medicine' },
  ]
  return (
    <section id="about" className="py-20 md:py-28 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative">
            <div className="relative aspect-[4/5] max-w-md">
              <img src={ABOUT_IMG} alt="About Dr. Mitchell" className="w-full h-full object-cover rounded-3xl shadow-2xl" />
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-blue-600 to-emerald-500 text-white rounded-2xl shadow-xl p-6 max-w-[200px]">
                <div className="text-4xl font-bold">15+</div>
                <div className="text-sm opacity-90 mt-1">Years of dedicated patient care</div>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">About Dr. Mitchell</span>
            <h2 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
              A doctor who treats the person, not just the symptoms.
            </h2>
            <p className="mt-5 text-slate-600 dark:text-slate-300 leading-relaxed">
              Dr. Sarah Mitchell blends rigorous clinical expertise with a deep respect for each patient's story. She believes the best medicine begins with listening — and her practice is built around trust, transparency, and measurable outcomes.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              {credentials.map((c, i) => (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 ring-1 ring-slate-200 dark:ring-slate-800"
                >
                  <div className="shrink-0 h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 grid place-items-center">
                    <c.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white text-sm">{c.title}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{c.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">What we offer</span>
          <h2 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
            Comprehensive care, under one roof.
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            From routine checkups to complex chronic care, our services are designed around your life — not the other way around.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative bg-white dark:bg-slate-800 rounded-2xl p-6 ring-1 ring-slate-200 dark:ring-slate-700 hover:shadow-2xl hover:ring-blue-200 dark:hover:ring-blue-900 transition-all cursor-pointer overflow-hidden"
            >
              <div className={`absolute -top-10 -right-10 h-40 w-40 rounded-full bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity`} />
              <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${s.color} text-white shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform`}>
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900 dark:text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{s.desc}</p>
              <div className="mt-5 flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all">
                Learn more <ArrowRight className="h-4 w-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">Testimonials</span>
          <h2 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
            Trusted by thousands of patients.
          </h2>
        </motion.div>
        <TestimonialsSlider />
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-10">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-2">
            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">Get in touch</span>
            <h2 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
              Book your appointment today.
            </h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              Our team will get back to you within 24 hours. For emergencies, please call our 24/7 line.
            </p>
            <div className="mt-8 space-y-4">
              {[
                { icon: MapPin, title: 'Visit us', text: '123 Wellness Ave, Suite 400\nSan Francisco, CA 94102' },
                { icon: Phone, title: 'Call us', text: '+1 (555) 123-4567' },
                { icon: Mail, title: 'Email us', text: 'hello@medicare-clinic.com' },
              ].map((c) => (
                <div key={c.title} className="flex gap-4 items-start">
                  <div className="shrink-0 h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 grid place-items-center text-white shadow-md">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{c.title}</div>
                    <div className="font-semibold text-slate-900 dark:text-white whitespace-pre-line">{c.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}

function DownloadCTA() {
  return (
    <section className="py-16 bg-slate-900 dark:bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-emerald-500/20" />
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="text-white">
            <h3 className="text-2xl md:text-3xl font-bold">Developer? Grab the source code.</h3>
            <p className="mt-2 text-blue-50">This entire website is open — download the Next.js + Tailwind + Framer Motion source.</p>
          </div>
          <a href="/api/download">
            <Button size="lg" className="h-12 px-7 bg-white text-blue-700 hover:bg-blue-50 text-base font-semibold shadow-xl">
              <Download className="mr-2 h-5 w-5" /> Download Source Code
            </Button>
          </a>
        </div>
      </motion.div>
    </section>
  )
}

const App = () => {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <Contact />
      <DownloadCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}

export default App
