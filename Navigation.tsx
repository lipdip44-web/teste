'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm z-50 border-b border-amber-500/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              SALT
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#specialties" className="text-gray-300 hover:text-amber-400 transition-colors text-sm">
              Especialidades
            </Link>
            <Link href="#testimonials" className="text-gray-300 hover:text-amber-400 transition-colors text-sm">
              Depoimentos
            </Link>
            <Link href="#contact" className="text-gray-300 hover:text-amber-400 transition-colors text-sm">
              Contacto
            </Link>
            <a
              href="https://wa.me/258871517777?text=Olá! Gostaria de fazer uma reserva no SALT."
              className="bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:shadow-amber-500/50 transition-all text-sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              Reservar
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-amber-400"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 pt-4 border-t border-amber-500/20">
            <Link
              href="#specialties"
              className="block text-gray-300 hover:text-amber-400 py-2 text-sm"
              onClick={() => setMobileMenuOpen(false)}
            >
              Especialidades
            </Link>
            <Link
              href="#testimonials"
              className="block text-gray-300 hover:text-amber-400 py-2 text-sm"
              onClick={() => setMobileMenuOpen(false)}
            >
              Depoimentos
            </Link>
            <Link
              href="#contact"
              className="block text-gray-300 hover:text-amber-400 py-2 text-sm"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contacto
            </Link>
            <a
              href="https://wa.me/258871517777?text=Olá! Gostaria de fazer uma reserva no SALT."
              className="block bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 px-4 py-2 rounded-full font-semibold mt-4 text-center text-sm"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
            >
              Reservar
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
