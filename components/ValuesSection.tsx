import { Bike, Wrench, MapPin } from 'lucide-react'

export function ValuesSection() {
  const values = [
    {
      icon: <Bike className="w-16 h-16 text-brand-red" />,
      title: "Variedad de modelos",
      description: "Amplia gama de motocicletas Hero para cada estilo de vida y necesidad"
    },
    {
      icon: <Wrench className="w-16 h-16 text-brand-red" />,
      title: "Servicio postventa",
      description: "Mantenimiento especializado y repuestos originales con garantía completa"
    },
    {
      icon: <MapPin className="w-16 h-16 text-brand-red" />,
      title: "Cobertura en los Andes",
      description: "Presencia estratégica en la región andina para estar cerca de ti"
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-black mb-4">
            ¿Por qué elegir Motos de los Andes?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Somos tu aliado perfecto para encontrar la motocicleta ideal y mantenerla en perfectas condiciones
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="flex justify-center mb-6">
                {value.icon}
              </div>
              <h3 className="text-2xl font-semibold text-brand-black mb-4">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}