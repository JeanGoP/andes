'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { MessageCircle, Phone, Mail, Instagram } from 'lucide-react'

export function ContactoSection() {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    telefono: '',
    mensaje: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Crear mensaje para WhatsApp
    const whatsappMessage = `Hola, me llamo ${formData.nombre}.

📧 Email: ${formData.correo}
📱 Teléfono: ${formData.telefono}

Mensaje: ${formData.mensaje}

Gracias por contactarme.`

    const whatsappNumber = "573001234567"
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    window.open(whatsappUrl, '_blank')

    // Reset form
    setFormData({
      nombre: '',
      correo: '',
      telefono: '',
      mensaje: ''
    })
  }

  const openWhatsApp = () => {
    const whatsappNumber = "573001234567"
    const message = "Hola, tengo una consulta sobre las motocicletas Hero. ¿Podrían ayudarme?"
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const socialLinks = [
    {
      icon: <Instagram size={24} />,
      label: "Instagram", 
      url: "https://www.instagram.com/hero.motosdelosandes/"
    },
    {
      icon: <MessageCircle size={24} />,
      label: "WhatsApp",
      action: openWhatsApp
    }
  ]

  return (
    <section id="contacto" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-black mb-4">
            Contáctanos
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Estamos aquí para ayudarte. Ponte en contacto con nosotros y encuentra la moto perfecta para ti
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="p-6">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="text-2xl font-bold text-brand-black">
                Envíanos un mensaje
              </CardTitle>
              <p className="text-gray-600">
                Completa el formulario y nos pondremos en contacto contigo
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre completo *
                  </label>
                  <Input
                    id="nombre"
                    name="nombre"
                    type="text"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    required
                    className="w-full"
                    placeholder="Tu nombre completo"
                  />
                </div>
                
                <div>
                  <label htmlFor="correo" className="block text-sm font-medium text-gray-700 mb-1">
                    Correo electrónico *
                  </label>
                  <Input
                    id="correo"
                    name="correo"
                    type="email"
                    value={formData.correo}
                    onChange={handleInputChange}
                    required
                    className="w-full"
                    placeholder="tu@email.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-1">
                    Teléfono *
                  </label>
                  <Input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    value={formData.telefono}
                    onChange={handleInputChange}
                    required
                    className="w-full"
                    placeholder="+57 300 123 4567"
                  />
                </div>
                
                <div>
                  <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-1">
                    Mensaje *
                  </label>
                  <Textarea
                    id="mensaje"
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full"
                    placeholder="Cuéntanos en qué podemos ayudarte..."
                  />
                </div>
                
                <Button 
                  type="submit"
                  className="w-full bg-brand-red hover:bg-red-700 text-white py-3 transition-all duration-300 hover:scale-105"
                >
                  Enviar solicitud
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Options */}
          <div className="space-y-6">
            {/* Contacto Directo Reorganizado */}
            <Card className="p-6 bg-white rounded-xl shadow-lg border border-gray-100">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-xl font-bold text-brand-black flex items-center gap-3">
                  <div className="p-2 bg-brand-red/10 rounded-lg">
                    <Phone className="w-5 h-5 text-brand-red" />
                  </div>
                  Contacto Directo
                </CardTitle>
                <p className="text-gray-600 text-sm">
                  Comunícate directamente con nuestras sedes
                </p>
              </CardHeader>
              
              <CardContent className="p-0">
                {/* Responsive Grid - 2 columns on desktop, stacked on mobile */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Columna 1: Teléfonos */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-brand-red/10 rounded-lg">
                        <Phone className="w-4 h-4 text-brand-red" />
                      </div>
                      <h4 className="font-semibold text-brand-black">Teléfonos</h4>
                    </div>
                    
                    <div className="space-y-3 pl-11">
                      <div className="flex flex-col space-y-1">
                        <span className="text-sm font-medium text-gray-700">Sede Bello:</span>
                        <a 
                          href="tel:+573122728532" 
                          className="text-brand-red hover:text-red-700 font-medium transition-colors duration-300"
                        >
                          +57 312 272 85 32
                        </a>
                      </div>
                      
                      <div className="flex flex-col space-y-1">
                        <span className="text-sm font-medium text-gray-700">Sede Envigado:</span>
                        <a 
                          href="tel:+573168976447" 
                          className="text-brand-red hover:text-red-700 font-medium transition-colors duration-300"
                        >
                          +57 316 897 64 47
                        </a>
                      </div>
                      
                      <div className="flex flex-col space-y-1">
                        <span className="text-sm font-medium text-gray-700">Sede Bogotá Centro:</span>
                        <a 
                          href="tel:+573012345678" 
                          className="text-brand-red hover:text-red-700 font-medium transition-colors duration-300"
                        >
                          +57 301 234 56 78
                        </a>
                      </div>
                      
                      <div className="flex flex-col space-y-1">
                        <span className="text-sm font-medium text-gray-700">Sede Chapinero:</span>
                        <a 
                          href="tel:+573109876543" 
                          className="text-brand-red hover:text-red-700 font-medium transition-colors duration-300"
                        >
                          +57 310 987 65 43
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Columna 2: Correos */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-brand-red/10 rounded-lg">
                        <Mail className="w-4 h-4 text-brand-red" />
                      </div>
                      <h4 className="font-semibold text-brand-black">Correos</h4>
                    </div>
                    
                    <div className="space-y-3 pl-11">
                      <div className="flex flex-col space-y-1">
                        <span className="text-sm font-medium text-gray-700">General:</span>
                        <a 
                          href="mailto:info@motosdelosandes.com" 
                          className="text-brand-red hover:text-red-700 font-medium transition-colors duration-300"
                        >
                          info@motosdelosandes.com
                        </a>
                      </div>
                      
                      <div className="flex flex-col space-y-1">
                        <span className="text-sm font-medium text-gray-700">Ventas:</span>
                        <a 
                          href="mailto:ventas@motosdelosandes.com" 
                          className="text-brand-red hover:text-red-700 font-medium transition-colors duration-300"
                        >
                          ventas@motosdelosandes.com
                        </a>
                      </div>
                      
                      <div className="flex flex-col space-y-1">
                        <span className="text-sm font-medium text-gray-700">Servicio Técnico:</span>
                        <a 
                          href="mailto:servicio@motosdelosandes.com" 
                          className="text-brand-red hover:text-red-700 font-medium transition-colors duration-300"
                        >
                          servicio@motosdelosandes.com
                        </a>
                      </div>
                      
                      <div className="flex flex-col space-y-1">
                        <span className="text-sm font-medium text-gray-700">Repuestos:</span>
                        <a 
                          href="mailto:repuestos@motosdelosandes.com" 
                          className="text-brand-red hover:text-red-700 font-medium transition-colors duration-300"
                        >
                          repuestos@motosdelosandes.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Button */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <Button 
                    onClick={openWhatsApp}
                    className="w-full bg-green-600 hover:bg-green-700 text-white flex items-center justify-center gap-3 py-3 transition-all duration-300 hover:scale-105"
                  >
                    <MessageCircle size={20} />
                    Escribir por WhatsApp
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card className="p-6">
              <CardHeader className="p-0 mb-4">
                <CardTitle className="text-xl font-bold text-brand-black">
                  Síguenos en Redes Sociales
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((social, index) => (
                    <button
                      key={index}
                      onClick={social.action ? social.action : () => window.open(social.url, '_blank')}
                      className="flex flex-col items-center p-4 bg-gray-50 rounded-lg hover:bg-brand-red hover:text-white transition-all duration-300 hover:scale-105 group"
                    >
                      <div className="text-brand-red group-hover:text-white mb-2">
                        {social.icon}
                      </div>
                      <span className="text-sm font-medium">{social.label}</span>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}