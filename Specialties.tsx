import Image from 'next/image'

export default function Specialties() {
  const specialties = [
    {
      id: 1,
      title: 'Carnes Grelhadas',
      description: 'Selecção premium de carnes grelhadas na brasa com temperos exclusivos',
      icon: '🔥',
    },
    {
      id: 2,
      title: 'Coquetéis Artesanais',
      description: 'Bebidas únicas crafted com ingredientes de qualidade internacional',
      icon: '🧊',
    },
    {
      id: 3,
      title: 'Frutos do Mar',
      description: 'Mariscos frescos trazidos diariamente da costa moçambicana',
      icon: '🌊',
    },
    {
      id: 4,
      title: 'Vinhos & Espumantes',
      description: 'Curadoria de vinhos internacionais e espumantes premium',
      icon: '🍷',
    },
    {
      id: 5,
      title: 'Pratos Assinatura',
      description: 'Criações exclusivas do chef que definem a essência do SALT',
      icon: '👨‍🍳',
    },
    {
      id: 6,
      title: 'Sobremesas Sofisticadas',
      description: 'Finais doces que elevam a experiência gastronómica',
      icon: '🍰',
    },
  ]

  return (
    <section id="specialties" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Nossas Especialidades</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Cada prato é uma experiência única, desenvolvido para destacar os sabores mais ousados
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {specialties.map((specialty) => (
            <div
              key={specialty.id}
              className="bg-slate-700/50 backdrop-blur-sm rounded-lg p-8 border border-amber-500/20 hover:border-amber-500/50 transition-all hover:bg-slate-700/70"
            >
              <div className="text-5xl mb-4">{specialty.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-amber-400">{specialty.title}</h3>
              <p className="text-gray-300">{specialty.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
