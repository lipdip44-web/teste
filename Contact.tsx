'use client'

import { useState, FormEvent } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    // Encode message for WhatsApp
    const messageText = `Olá! Meu nome é ${formData.name}. Email: ${formData.email}. Telefone: ${formData.phone}. Mensagem: ${formData.message}`
    const encodedMessage = encodeURIComponent(messageText)
    
    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/258871517777?text=${encodedMessage}`, '_blank')
    
    // Reset form and show confirmation
    setFormData({ name: '', email: '', phone: '', message: '' })
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-8">Entre em Contacto</h2>
            
            <div className="space-y-8">
              {/* Address */}
              <div className="flex gap-4">
                <div className="text-amber-400 text-2xl flex-shrink-0">📍</div>
                <div>
                  <h3 className="font-bold text-white mb-2">Localização</h3>
                  <p className="text-gray-400">
                    Avenida de Marginal<br />
                    Jardim Centenário<br />
                    Maputo 1100, Moçambique
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="text-amber-400 text-2xl flex-shrink-0">📱</div>
                <div>
                  <h3 className="font-bold text-white mb-2">Telefone / WhatsApp</h3>
                  <a
                    href="tel:+258871517777"
                    className="text-gray-400 hover:text-amber-400 transition-colors"
                  >
                    +258 87 151 7777
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="text-amber-400 text-2xl flex-shrink-0">🕐</div>
                <div>
                  <h3 className="font-bold text-white mb-2">Horário de Funcionamento</h3>
                  <p className="text-gray-400">
                    Segunda - Sexta: 11:00 - 21:30<br />
                    Sábado: 12:00 - 22:30<br />
                    Domingo: 12:00 - 21:00
                  </p>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-4">
                <div className="text-amber-400 text-2xl flex-shrink-0">🌐</div>
                <div>
                  <h3 className="font-bold text-white mb-3">Redes Sociais</h3>
                  <div className="flex gap-4">
                    <a
                      href="https://www.instagram.com/salt_mz"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-amber-400 transition-colors"
                    >
                      Instagram
                    </a>
                    <a
                      href="https://saltmz.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-amber-400 transition-colors"
                    >
                      Website
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white font-semibold mb-2" htmlFor="name">
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-700 border border-amber-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition-colors"
                  placeholder="Seu nome completo"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2" htmlFor="email">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-700 border border-amber-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition-colors"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2" htmlFor="phone">
                  Telefone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-slate-700 border border-amber-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition-colors"
                  placeholder="(+258) 87 151 7777"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2" htmlFor="message">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full bg-slate-700 border border-amber-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition-colors resize-none"
                  placeholder="Sua mensagem aqui..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 font-bold py-3 rounded-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-all transform hover:scale-105"
              >
                Enviar via WhatsApp
              </button>

              {submitted && (
                <p className="text-amber-400 text-center font-semibold">
                  Mensagem enviada com sucesso!
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
