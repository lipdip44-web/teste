'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Specialties from '@/components/Specialties'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'

export default function Page() {
  return (
    <main className="w-full bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      <Navigation />
      <Hero />
      <Specialties />
      <Testimonials />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  )
}
