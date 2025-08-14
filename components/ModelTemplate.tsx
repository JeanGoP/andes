'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { Instagram, MessageCircle, ArrowLeft } from 'lucide-react'
import { Logo } from './Logo'
import { MobileNavigation } from './MobileNavigation'
import { ModelViewer } from './ModelViewer'
import { getModelConfiguration } from './ModelConfigExamples'

interface ModelTemplateProps {
  model: {
    id: number
    name: string
    category: string
    images: string[]
    description: string
    longDescription: string
    specifications: {
      motor: string
      cilindrada: string
      potencia: string
      consumo: string
      tanque: string
      transmision: string
      peso: string
      frenos: string
      suspension: string
    }
    features: string[]
    price: string
  }
  onBack?: () => void
  onNavigateToSection?: (section: string) => void
  onNavigateToPromociones?: () => void
}

interface ColorOption {
  id: string
  name: string
  colorCode: string
  image: string
  gradient?: string
}

export function ModelTemplate({ model, onBack, onNavigateToSection, onNavigateToPromociones }: ModelTemplateProps) {
  
  // Obtener configuración del modelo desde la configuración centralizada
  const modelConfig = getModelConfiguration(model.name)

  const handleWhatsAppContact = () => {
    const whatsappNumber = "573152959977"
    const message = `Hola, estoy interesado en solicitar información sobre la ${model.name}. 

Me gustaría conocer:
- Precio final con documentos
- Planes de financiación disponibles
- Tiempo de entrega
- Garantía y servicio postventa

¡Espero su respuesta!`
    
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const handleQuoteRequest = () => {
    const whatsappNumber = "573152959977"
    const message = `Hola, me interesa solicitar una cotización para la ${model.name}. ¿Podrían enviarme información detallada sobre precios y disponibilidad?`
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const handleNavigateToHomeSection = (section: string) => {
    if (onBack) {
      onBack()
      setTimeout(() => {
        const element = document.getElementById(section)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    }
  }

  const openInstagram = () => {
    window.open('https://www.instagram.com/hero.motosdelosandes/', '_blank')
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header minimalista */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-6 md:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo con botón de regreso */}
            <div className="flex items-center space-x-4">
              <button 
                onClick={onBack}
                className="text-gray-600 hover:text-brand-red transition-colors p-2 hover:bg-gray-100 rounded-lg"
              >
                <ArrowLeft size={20} />
              </button>
              <button 
                onClick={onBack}
                className="flex items-center space-x-3 transition-all duration-300 hover:scale-105"
              >
                <Logo size="xs" variant="light" />
                <div className="flex flex-col justify-center">
                  <h1 className="text-base font-semibold text-brand-black uppercase leading-tight">Motos de los Andes</h1>
                  <p className="text-xs text-gray-600 -mt-0.5 leading-tight">Concesionario Oficial Hero</p>
                </div>
              </button>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-5">
              <button 
                onClick={() => handleNavigateToHomeSection('inicio')}
                className="text-black text-sm font-normal hover:text-brand-red transition-colors"
              >
                Inicio
              </button>
              <button 
                onClick={() => handleNavigateToHomeSection('modelos')}
                className="text-black text-sm font-normal hover:text-brand-red transition-colors"
              >
                Modelos
              </button>
              <button 
                onClick={() => handleNavigateToHomeSection('postventa')}
                className="text-black text-sm font-normal hover:text-brand-red transition-colors"
              >
                Postventa
              </button>
              
              <Button
                onClick={openInstagram}
                variant="outline"
                size="sm"
                className="header-social-btn flex items-center gap-2 px-3 py-2"
              >
                <Instagram size={14} />
                <span className="text-sm font-normal">Instagram</span>
              </Button>

              <Button
                onClick={handleWhatsAppContact}
                variant="outline"
                size="sm"
                className="header-social-btn flex items-center gap-2 px-3 py-2"
              >
                <MessageCircle size={14} />
                <span className="text-sm font-normal">WhatsApp</span>
              </Button>
            </nav>

            {/* Mobile Navigation */}
            <MobileNavigation 
              onNavigateToSection={handleNavigateToHomeSection}
              onNavigateToPromociones={onNavigateToPromociones}
              onBack={onBack}
              currentView="model-detail"
            />
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="pt-16">
        {/* 1. Encabezado con título + imagen principal */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-brand-black uppercase tracking-wide mb-8">
              {model.name}
            </h1>
            
            <div className="max-w-2xl mx-auto">
              <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg bg-white">
                <ImageWithFallback
                  src={model.images[0]}
                  alt={`${model.name} imagen principal`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Bloque principal - Vista 360° + Selector de colores */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-8">
            <ModelViewer
              modelName={model.name}
              images360={modelConfig.images360}
              colorOptions={modelConfig.colors}
            />
          </div>
        </section>

        {/* 3. Bloque inferior - Detalles del modelo */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-8">
            <div className="max-w-3xl mx-auto text-center">
              {/* Título del modelo */}
              <h2 className="text-3xl font-bold text-brand-black uppercase mb-6">
                {model.name}
              </h2>
              
              {/* Descripción */}
              <p className="text-lg text-gray-700 leading-relaxed mb-8 max-w-2xl mx-auto">
                {model.longDescription}
              </p>
              
              {/* Precio */}
              <div className="mb-8">
                <div className="text-4xl font-bold text-brand-red mb-2">
                  {model.price}
                </div>
                <p className="text-sm text-gray-500">
                  * Precio de referencia sujeto a cambios. Consulta disponibilidad.
                </p>
              </div>
              
              {/* Botón de cotización */}
              <div className="max-w-md mx-auto">
                <Button 
                  onClick={handleQuoteRequest}
                  size="lg"
                  className="cotizar-btn w-full"
                >
                  <MessageCircle size={18} className="mr-2" />
                  Solicitar Cotización
                </Button>
              </div>
              
              {/* Información adicional */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-4">
                  ¿Necesitas más información sobre este modelo?
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    onClick={handleWhatsAppContact}
                    variant="outline"
                    className="border-brand-red text-brand-red hover:bg-brand-red hover:text-white"
                  >
                    <MessageCircle size={16} className="mr-2" />
                    Contacto WhatsApp
                  </Button>
                  <Button 
                    onClick={openInstagram}
                    variant="outline"
                    className="border-gray-300 text-gray-600 hover:bg-gray-600 hover:text-white"
                  >
                    <Instagram size={16} className="mr-2" />
                    Síguenos en Instagram
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Botón flotante de WhatsApp */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={handleWhatsAppContact}
          className="group bg-black hover:bg-[#e33332] text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
        >
          <MessageCircle size={24} />
          <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-black text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Consulta sobre {model.name}
          </span>
        </button>
      </div>
    </div>
  )
}