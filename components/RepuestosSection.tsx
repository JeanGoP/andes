import image_2c02e7747e7414a4c1a5102bc64c374d4e81b088 from 'figma:asset/2c02e7747e7414a4c1a5102bc64c374d4e81b088.png';
'use client'

import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'
import { Phone, MapPin, Clock } from 'lucide-react'
import { ImageWithFallback } from './figma/ImageWithFallback'

export function RepuestosSection() {
  const handleContactRepuestos = () => {
    const whatsappNumber = "573152959977"
    const message = "Hola, necesito información sobre repuestos para la marca Hero. ¿Podrían ayudarme con la disponibilidad y precios?"
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const almacenes = [
    {
      name: "Almacén Principal Medellín",
      phone: "+57 (4) 444-5555",
      location: "Centro de Medellín",
      schedule: "Lunes a Viernes: 7:00 AM - 5:00 PM\nSábados: 8:00 AM - 4:00 PM"
    },
    {
      name: "Almacén Bogotá",
      phone: "+57 (1) 555-6666",
      location: "Zona Industrial Bogotá",
      schedule: "Lunes a Viernes: 7:00 AM - 5:00 PM\nSábados: 8:00 AM - 4:00 PM"
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-brand-black mb-8">
            Almacenes de Repuestos
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Información principal con imagen horizontal más grande */}
          <Card className="p-0 mb-8 bg-white border-2 border-gray-200 overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 h-80">
                {/* Imagen horizontal grande */}
                <div className="relative">
                  <ImageWithFallback
                    src={image_2c02e7747e7414a4c1a5102bc64c374d4e81b088}
                    alt="Almacén de repuestos para motocicletas"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Contenido - Centrado mejorado verticalmente */}
                <div className="p-6 md:p-8 flex flex-col justify-start pt-12 md:pt-16">
                  <h3 className="text-2xl font-bold text-brand-black mb-4">
                    Repuestos Originales Hero
                  </h3>
                  <p className="text-gray-600 mb-6 text-justify">
                    Contamos con almacenes especializados en repuestos originales para motocicletas Hero. 
                    Stock permanente, precios competitivos y atención especializada para mantener tu motocicleta 
                    en perfectas condiciones.
                  </p>
                  
                  <Button
                    onClick={handleContactRepuestos}
                    size="lg"
                    className="bg-brand-red hover:bg-red-700 text-white px-8 py-3 hover:scale-105 transition-all duration-300 w-fit"
                  >
                    <Phone size={18} className="mr-2" />
                    Contactar para Repuestos
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Almacenes */}
          <div className="grid md:grid-cols-2 gap-6">
            {almacenes.map((almacen, index) => (
              <Card key={index} className="border-2 border-gray-200 hover:border-brand-red transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6">
                  <h4 className="text-xl font-semibold text-brand-black mb-4">
                    {almacen.name}
                  </h4>
                  
                  <div className="space-y-4">
                    {/* Teléfono */}
                    <div className="flex items-start">
                      <Phone className="w-5 h-5 text-brand-red mr-3 mt-0.5" />
                      <div>
                        <p className="font-medium text-brand-black">Teléfono directo</p>
                        <p className="text-gray-700">{almacen.phone}</p>
                      </div>
                    </div>

                    {/* Ubicación */}
                    <div className="flex items-start">
                      <MapPin className="w-5 h-5 text-brand-red mr-3 mt-0.5" />
                      <div>
                        <p className="font-medium text-brand-black">Ubicación</p>
                        <p className="text-gray-700">{almacen.location}</p>
                      </div>
                    </div>

                    {/* Horarios */}
                    <div className="flex items-start">
                      <Clock className="w-5 h-5 text-brand-red mr-3 mt-0.5" />
                      <div>
                        <p className="font-medium text-brand-black">Horarios</p>
                        <div className="text-gray-700">
                          {almacen.schedule.split('\n').map((line, lineIndex) => (
                            <p key={lineIndex} className="text-sm">{line}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}