import { Card, CardContent } from './ui/card'
import { Settings, Shield, Package, Users } from 'lucide-react'

export function PostventaSection() {
  const services = [
    {
      icon: <Settings className="w-12 h-12 text-brand-red" />,
      title: "Mantenimiento Preventivo",
      description: "Servicios programados para mantener tu moto en óptimas condiciones",
      features: ["Cambio de aceite", "Revisión de frenos", "Ajuste de cadena", "Limpieza general"]
    },
    {
      icon: <Shield className="w-12 h-12 text-brand-red" />,
      title: "Garantía Completa",
      description: "Protección total para tu inversión con cobertura extendida",
      features: ["2 años de garantía", "Cobertura nacional", "Repuestos originales", "Mano de obra"]
    },
    {
      icon: <Package className="w-12 h-12 text-brand-red" />,
      title: "Repuestos Originales",
      description: "Amplio inventario de repuestos genuinos Hero disponibles",
      features: ["Stock permanente", "Precios competitivos", "Entrega rápida", "Calidad garantizada"]
    },
    {
      icon: <Users className="w-12 h-12 text-brand-red" />,
      title: "Servicio Técnico Especializado",
      description: "Técnicos certificados por Hero para el mejor servicio",
      features: ["Personal capacitado", "Herramientas especializadas", "Diagnóstico preciso", "Atención personalizada"]
    }
  ]

  return (
    <section id="postventa" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-black mb-4">
            Servicio Postventa
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tu tranquilidad es nuestra prioridad. Ofrecemos servicios integrales para mantener tu moto en perfectas condiciones
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {service.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-brand-black mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-700">
                          <div className="w-2 h-2 bg-brand-red rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}