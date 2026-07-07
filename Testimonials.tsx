export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'João Silva',
      location: 'Maputo',
      text: 'Uma experiência extraordinária! O ambiente é sofisticado, a comida é excepcional e o serviço impecável. Voltarei com certeza.',
      rating: 5,
      initials: 'JS',
      color: 'bg-amber-500',
    },
    {
      id: 2,
      name: 'Maria Santos',
      location: 'Inhambane',
      text: 'Os coquetéis artesanais são simplesmente incríveis. Cada detalhe mostra a dedicação do SALT à qualidade e excelência.',
      rating: 5,
      initials: 'MS',
      color: 'bg-orange-500',
    },
    {
      id: 3,
      name: 'Carlos Mendes',
      location: 'Beira',
      text: 'Melhor restaurante em que estive em Moçambique. Recomendo para qualquer ocasião especial. Merece uma estrela Michelin!',
      rating: 5,
      initials: 'CM',
      color: 'bg-red-500',
    },
  ]

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">O Que Dizem Nossos Clientes</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Histórias reais de pessoas que viveram momentos inesquecíveis no SALT
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-slate-700/50 backdrop-blur-sm rounded-lg p-8 border border-amber-500/20"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-amber-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Comment */}
              <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className={`${testimonial.color} w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg`}>
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
