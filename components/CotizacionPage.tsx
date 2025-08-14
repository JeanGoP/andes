'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'
import { ImageWithFallback } from './figma/ImageWithFallback'
import cotizacionBanner from 'figma:asset/944161ac0484cb36a27dfb501b8b2fbef8437d5b.png'
import cotizacionBannerMobile from 'figma:asset/2538723234f79a308dbbd588b1872e735c1e1a40.png'
import { MessageCircle, ArrowLeft, User, IdCard, Phone, Mail, FileText } from 'lucide-react'
import { Header } from './Header'
import { Footer } from './Footer'

interface CotizacionPageProps {
  onBack?: () => void
  onNavigateToSection?: (section: string) => void
  onNavigateToPromociones?: () => void
  onNavigateToCotizacion?: () => void
}

export function CotizacionPage({ onBack, onNavigateToSection, onNavigateToPromociones, onNavigateToCotizacion }: CotizacionPageProps) {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    identificacion: '',
    contacto: '',
    email: '',
    mensaje: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Crear mensaje para WhatsApp con toda la información
    const whatsappMessage = `
🏍️ *SOLICITUD DE COTIZACIÓN - MOTOS DE LOS ANDES*

👤 *Información del Cliente:*
• Nombre: ${formData.nombre} ${formData.apellido}
• Identificación: ${formData.identificacion}
• Teléfono: ${formData.contacto}
• Email: ${formData.email}

📝 *Solicitud:*
${formData.mensaje}

---
Solicitud enviada desde la página web oficial.
    `.trim()

    // Enviar por WhatsApp
    const whatsappNumber = "573152959977"
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    
    // Simular delay de envío
    setTimeout(() => {
      window.open(whatsappUrl, '_blank')
      setIsSubmitting(false)
      
      // Opcional: Limpiar formulario después del envío
      setFormData({
        nombre: '',
        apellido: '',
        identificacion: '',
        contacto: '',
        email: '',
        mensaje: ''
      })
      
      // Mostrar mensaje de éxito (opcional)
      alert('Información enviada exitosamente. Serás redirigido a WhatsApp para completar tu solicitud.')
    }, 1500)
  }

  const isFormValid = Object.values(formData).every(value => value.trim() !== '')

  return (
    <div className="min-h-screen bg-white">
      
      {/* HEADER FIJO */}
      <Header 
        onNavigateToPromociones={onNavigateToPromociones}
        onNavigateToCotizacion={onNavigateToCotizacion}
        onNavigateToSection={onNavigateToSection}
        onNavigateToHome={onBack}
        currentView="cotizacion"
      />
      
      {/* BANNER INICIAL CON OVERLAY RESPONSIVE */}
      <section className="relative w-full h-[70vh] overflow-hidden" style={{ marginTop: '56px' }}>
        {/* Imagen de fondo de borde a borde - RESPONSIVE */}
        <div className="absolute inset-0 w-full h-full">
          {/* Imagen para escritorio (oculta en móvil) */}
          <img
            src={cotizacionBanner}
            alt="Banner Cotización Motos de los Andes - Escritorio"
            className="hidden md:block w-full h-full object-cover"
          />
          {/* Imagen para móvil (oculta en escritorio) */}
          <img
            src={cotizacionBannerMobile}
            alt="Banner Cotización Motos de los Andes - Móvil"
            className="block md:hidden w-full h-full object-cover object-center"
          />
        </div>
        
        {/* Overlay optimizado para ambas imágenes - mejor legibilidad */}
        <div 
          className="absolute inset-0 w-full h-full bg-black"
          style={{ 
            mixBlendMode: 'multiply',
            opacity: 0.5 // Reducido para mejor visibilidad en imagen móvil
          }}
        />
        {/* Overlay adicional para móviles si es necesario */}
        <div 
          className="absolute inset-0 w-full h-full bg-gradient-to-b from-black/20 via-transparent to-black/40 md:hidden"
        />
        
        {/* Botón de regreso responsive */}
        <button 
          onClick={onBack}
          className="absolute top-6 left-6 md:top-8 md:left-8 z-20 bg-white/90 backdrop-blur-sm text-black p-3 md:p-4 rounded-full hover:bg-white transition-all duration-300 shadow-xl hover:scale-110"
        >
          <ArrowLeft size={20} className="md:w-6 md:h-6" />
        </button>
        
        {/* Título centrado - Poppins Bold responsivo para ambas imágenes */}
        <div className="absolute inset-0 flex items-center justify-center z-10 px-4">
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl text-white uppercase tracking-wide text-center"
              style={{ 
                fontFamily: 'Poppins, sans-serif',
                fontWeight: '700',
                textShadow: '3px 3px 12px rgba(0,0,0,0.8)',
                letterSpacing: '0.1em'
              }}>
            COTIZACIÓN
          </h1>
        </div>
      </section>

      {/* FORMULARIO DE COTIZACIÓN */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            
            {/* Introducción */}
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-brand-black uppercase tracking-wide mb-6">
                Solicita tu Cotización
              </h2>
              <div className="w-24 h-1 bg-brand-red mx-auto mb-6"></div>
              <p className="text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
                Completa el siguiente formulario y uno de nuestros asesores especializados se pondrá en contacto contigo 
                para ofrecerte la mejor propuesta personalizada para tu nueva motocicleta Hero.
              </p>
            </div>

            {/* Formulario en tarjeta blanca */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* Fila 1: Nombre y Apellido */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="nombre" className="flex items-center gap-2 text-brand-black font-semibold">
                      <User size={18} className="text-brand-red" />
                      Nombre *
                    </Label>
                    <Input
                      id="nombre"
                      type="text"
                      placeholder="Ingresa tu nombre"
                      value={formData.nombre}
                      onChange={(e) => handleInputChange('nombre', e.target.value)}
                      required
                      className="h-12 text-lg border-gray-300 focus:border-brand-red focus:ring-brand-red/20"
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <Label htmlFor="apellido" className="flex items-center gap-2 text-brand-black font-semibold">
                      <User size={18} className="text-brand-red" />
                      Apellido *
                    </Label>
                    <Input
                      id="apellido"
                      type="text"
                      placeholder="Ingresa tu apellido"
                      value={formData.apellido}
                      onChange={(e) => handleInputChange('apellido', e.target.value)}
                      required
                      className="h-12 text-lg border-gray-300 focus:border-brand-red focus:ring-brand-red/20"
                    />
                  </div>
                </div>

                {/* Fila 2: Identificación y Contacto */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="identificacion" className="flex items-center gap-2 text-brand-black font-semibold">
                      <IdCard size={18} className="text-brand-red" />
                      Número de Identificación *
                    </Label>
                    <Input
                      id="identificacion"
                      type="text"
                      placeholder="CC, TI, CE, etc."
                      value={formData.identificacion}
                      onChange={(e) => handleInputChange('identificacion', e.target.value)}
                      required
                      className="h-12 text-lg border-gray-300 focus:border-brand-red focus:ring-brand-red/20"
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <Label htmlFor="contacto" className="flex items-center gap-2 text-brand-black font-semibold">
                      <Phone size={18} className="text-brand-red" />
                      Número de Contacto *
                    </Label>
                    <Input
                      id="contacto"
                      type="tel"
                      placeholder="Celular o teléfono fijo"
                      value={formData.contacto}
                      onChange={(e) => handleInputChange('contacto', e.target.value)}
                      required
                      className="h-12 text-lg border-gray-300 focus:border-brand-red focus:ring-brand-red/20"
                    />
                  </div>
                </div>

                {/* Fila 3: Email */}
                <div className="space-y-3">
                  <Label htmlFor="email" className="flex items-center gap-2 text-brand-black font-semibold">
                    <Mail size={18} className="text-brand-red" />
                    Correo Electrónico *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="ejemplo@correo.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                    className="h-12 text-lg border-gray-300 focus:border-brand-red focus:ring-brand-red/20"
                  />
                </div>

                {/* Fila 4: Mensaje/Solicitud */}
                <div className="space-y-3">
                  <Label htmlFor="mensaje" className="flex items-center gap-2 text-brand-black font-semibold">
                    <FileText size={18} className="text-brand-red" />
                    Mensaje / Solicitud *
                  </Label>
                  <Textarea
                    id="mensaje"
                    placeholder="Describe qué modelo te interesa, si tienes alguna pregunta específica, requisitos especiales, etc. Entre más detalles proporciones, mejor podremos asesorarte."
                    value={formData.mensaje}
                    onChange={(e) => handleInputChange('mensaje', e.target.value)}
                    required
                    rows={5}
                    className="text-lg border-gray-300 focus:border-brand-red focus:ring-brand-red/20 resize-none"
                  />
                </div>

                {/* Botón de envío */}
                <div className="pt-6">
                  <Button
                    type="submit"
                    disabled={!isFormValid || isSubmitting}
                    className="cotizar-btn text-lg py-6 px-8 font-semibold uppercase tracking-wide w-full md:w-auto mx-auto block"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center gap-3">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Enviando información...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-3">
                        <MessageCircle size={20} />
                        Enviar Información
                      </div>
                    )}
                  </Button>
                  
                  {/* Nota final */}
                  <p className="text-center text-sm text-gray-500 mt-6 max-w-lg mx-auto leading-relaxed">
                    Un asesor se pondrá en contacto contigo lo antes posible para brindarte una cotización 
                    personalizada y resolver todas tus dudas.
                  </p>
                </div>
              </form>
            </div>

            {/* Información adicional */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="p-4 bg-brand-red/10 rounded-full inline-block mb-4">
                  <MessageCircle size={32} className="text-brand-red" />
                </div>
                <h4 className="font-bold text-xl text-brand-black mb-3">Respuesta Rápida</h4>
                <p className="text-gray-600">Recibe respuesta en menos de 24 horas hábiles</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="p-4 bg-brand-red/10 rounded-full inline-block mb-4">
                  <User size={32} className="text-brand-red" />
                </div>
                <h4 className="font-bold text-xl text-brand-black mb-3">Asesoría Personalizada</h4>
                <p className="text-gray-600">Expertos especializados en motocicletas Hero</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="p-4 bg-brand-red/10 rounded-full inline-block mb-4">
                  <Phone size={32} className="text-brand-red" />
                </div>
                <h4 className="font-bold text-xl text-brand-black mb-3">Contacto Directo</h4>
                <p className="text-gray-600">Comunicación vía WhatsApp para mayor comodidad</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER FIJO */}
      <Footer 
        onNavigateToPromociones={onNavigateToPromociones}
        onNavigateToCotizacion={onNavigateToCotizacion}
        onNavigateToSection={onNavigateToSection}
        onNavigateToHome={onBack}
        currentView="cotizacion"
      />

      {/* Botón flotante de WhatsApp */}
      <div className="fixed bottom-8 right-8 z-50">
        <button
          onClick={() => {
            const whatsappNumber = "573152959977"
            const message = "Hola, tengo una consulta sobre el proceso de cotización. ¿Podrían ayudarme?"
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
            window.open(whatsappUrl, '_blank')
          }}
          className="group bg-black hover:bg-[#e33332] text-white p-5 rounded-full shadow-2xl transition-all duration-300 hover:scale-110"
        >
          <MessageCircle size={28} />
          <span className="absolute right-20 top-1/2 -translate-y-1/2 bg-black text-white px-4 py-3 rounded-xl text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
            ¿Necesitas ayuda?
          </span>
        </button>
      </div>
    </div>
  )
}