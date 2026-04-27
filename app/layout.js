import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata = {
  title: 'Dr. Sarah Mitchell — Compassionate Family Medicine & Preventive Care',
  description:
    'Book an appointment with Dr. Sarah Mitchell — board-certified physician specializing in family medicine, preventive care, and wellness. Modern, patient-first healthcare.',
  keywords: ['doctor', 'medical', 'clinic', 'family medicine', 'healthcare', 'appointment', 'wellness'],
  openGraph: {
    title: 'Dr. Sarah Mitchell — Healthcare You Can Trust',
    description: 'Modern patient-first healthcare. Book your appointment today.',
    type: 'website',
  },
}

export const viewport = {
  themeColor: '#2563eb',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  )
}
