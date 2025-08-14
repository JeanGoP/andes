import image_d75780aef27af8a6312e083e35ac0784988f4224 from 'figma:asset/d75780aef27af8a6312e083e35ac0784988f4224.png';
import image_3418cf19931eb9489d76b2c2912497446b0f6449 from 'figma:asset/3418cf19931eb9489d76b2c2912497446b0f6449.png';
import image_c11ebd692447e571c73e00e3dd5ea978bbafb671 from 'figma:asset/c11ebd692447e571c73e00e3dd5ea978bbafb671.png';
import image_e9cfc98c5ed8aa7bbd002b86a29009cc8543275f from 'figma:asset/e9cfc98c5ed8aa7bbd002b86a29009cc8543275f.png';
'use client'

import { Card, CardContent } from './ui/card'
import { ImageWithFallback } from './figma/ImageWithFallback'

export function AliadosFinancierosSection() {
  // Logos ficticios para reemplazar posteriormente
  const aliados = [
    {
      name: "Banco Financiero",
      logo: image_e9cfc98c5ed8aa7bbd002b86a29009cc8543275f,
      description: "Créditos con tasas preferenciales"
    },
    {
      name: "CrediMoto",
      logo: image_c11ebd692447e571c73e00e3dd5ea978bbafb671,
      description: "Financiación especializada en vehículos"
    },
    {
      name: "Fácil Financiación",
      logo: image_3418cf19931eb9489d76b2c2912497446b0f6449,
      description: "Aprobación en 24 horas"
    },
    {
      name: "Banco Popular Motor",
      logo: image_d75780aef27af8a6312e083e35ac0784988f4224,
      description: "Tu aliado para comprar tu moto"
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-brand-black mb-4">
            Aliados Financieros
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Haz realidad el sueño de tener tu motocicleta Hero con nuestros aliados financieros de confianza
          </p>
        </div>

        {/* Logos de aliados financieros */}
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold text-brand-black text-center mb-8">
            Nuestros Aliados de Confianza
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {aliados.map((aliado, index) => (
              <Card key={index} className="bg-white border-2 border-gray-200 hover:border-brand-red transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="mb-4">
                    <ImageWithFallback
                      src={aliado.logo}
                      alt={`Logo ${aliado.name}`}
                      className="w-full h-20 object-contain mx-auto bg-gray-100 rounded-lg p-2"
                    />
                  </div>
                  <h4 className="font-semibold text-brand-black mb-2">
                    {aliado.name}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {aliado.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Nota informativa */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 max-w-2xl mx-auto">
            * Las condiciones de financiamiento están sujetas a evaluación crediticia. 
            Consulta términos y condiciones con cada entidad financiera.
          </p>
        </div>
      </div>
    </section>
  )
}