export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-6 inline-block">
          <span className="text-sm font-semibold text-amber-400 bg-amber-500/10 px-4 py-2 rounded-full border border-amber-500/30">
            Experiência Gastronómica Premium
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          Where Ice Meets{' '}
          <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
            Fire
          </span>
        </h1>

        <p className="text-xl sm:text-2xl text-gray-300 mb-4 font-light">
          Bold flavours. Crafted moments. Unforgettable nights.
        </p>

        <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
          Descubra uma experiência culinária única em Maputo, onde sabores ousados encontram momentos perfeitos à mesa.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://wa.me/258871517777?text=Olá! Gostaria de fazer uma reserva no SALT."
            className="bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 px-8 py-4 rounded-full font-bold hover:shadow-2xl hover:shadow-amber-500/50 transition-all transform hover:scale-105 text-lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Fazer Reserva
          </a>
          <a
            href="https://saltmz.com/menu"
            className="border-2 border-amber-400 text-amber-400 px-8 py-4 rounded-full font-bold hover:bg-amber-400/10 transition-all text-lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver Menu
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center pt-12 border-t border-amber-500/20">
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-amber-400">150+</div>
            <p className="text-gray-400 text-sm mt-2">Pratos Exclusivos</p>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-amber-400">5★</div>
            <p className="text-gray-400 text-sm mt-2">Avaliação Média</p>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-amber-400">2K+</div>
            <p className="text-gray-400 text-sm mt-2">Clientes Satisfeitos</p>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-amber-400">10+</div>
            <p className="text-gray-400 text-sm mt-2">Anos de Excelência</p>
          </div>
        </div>
      </div>
    </section>
  )
}
