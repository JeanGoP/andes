import image_70b79144010ab5c417bc0a49e45fc845a2453faf from 'figma:asset/70b79144010ab5c417bc0a49e45fc845a2453faf.png';
import image_9528e8dc594aba456de90f62684669ead489926d from 'figma:asset/9528e8dc594aba456de90f62684669ead489926d.png';
import image_423937f11a2a923847f17ac63876f359a6a5502f from 'figma:asset/423937f11a2a923847f17ac63876f359a6a5502f.png';
import image_bb2ddc636eede40ace04b1320cdccb6ad3d64a48 from 'figma:asset/bb2ddc636eede40ace04b1320cdccb6ad3d64a48.png';
import image_17ac6f029cceb6115db64271ba3e154273046a12 from 'figma:asset/17ac6f029cceb6115db64271ba3e154273046a12.png';
'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { Instagram, MessageCircle, Download, Wrench, Zap, Shield, Gauge, Fuel, Clock, Cog, Heart, AlertCircle } from 'lucide-react'
import { Logo } from './Logo'
import { Footer } from './Footer'
import { MobileNavigation } from './MobileNavigation'
import { Viewer360 } from './Viewer360'
import { ColorSelector } from './ColorSelector'
import { Eco100Viewer } from './Eco100Viewer'

interface ModelDetailPageProps {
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

export function ModelDetailPage({ model, onBack, onNavigateToSection, onNavigateToPromociones }: ModelDetailPageProps) {
  // Mapeo de URLs de fichas técnicas por nombre de modelo
  const getTechnicalSheetInfo = (modelName: string) => {
    const sheets: Record<string, { url?: string, type: 'catalog' | 'manual' | 'unavailable', message?: string }> = {
      // TRABAJO
      'ECO 100': {
        url: 'https://heromotos.com.co/wp-content/uploads/2023/09/Catalogo-Eco-100.pdf',
        type: 'catalog'
      },
      'ECO T': {
        type: 'unavailable',
        message: 'Catálogo no disponible actualmente'
      },
      'ECO DELUXE CLÁSICA': {
        url: 'https://heromotos.com.co/wp-content/uploads/2023/09/Catalogo-Eco-Deluxe-Clasica.pdf',
        type: 'catalog'
      },
      'ECO DELUXE': {
        url: 'https://heromotos.com.co/wp-content/uploads/2023/09/Manual-Eco-Deluxe.pdf',
        type: 'manual',
        message: 'Manual de usuario disponible'
      },
      'SPLENDOR XPRO': {
        url: 'https://heromotos.com.co/wp-content/uploads/2023/09/Catalogo-Splendor-Xpro.pdf',
        type: 'catalog'
      },
      'IGNITOR 5S': {
        url: 'https://heromotos.com.co/wp-content/uploads/2023/09/Catalogo-Ignitor.pdf',
        type: 'catalog'
      },
      'IGNITOR XTECH': {
        url: 'https://heromotos.com.co/wp-content/uploads/2025/03/catalogoIgnitorXtec-1.pdf',
        type: 'catalog'
      },
      // URBANAS
      'HUNK 125R': {
        url: 'https://heromotos.com.co/wp-content/uploads/2025/03/Catalogo_Hunk125R_CO.pdf',
        type: 'catalog'
      },
      'HUNK 150XT': {
        url: 'https://heromotos.com.co/wp-content/uploads/2024/11/catalogoHunk150Xtec.pdf',
        type: 'catalog'
      },
      'HUNK 160R': {
        url: 'https://heromotos.com.co/wp-content/uploads/2023/09/Catalogo-Hunk-160R.pdf',
        type: 'catalog'
      },
      'HUNK 160R 4V': {
        url: 'https://heromotos.com.co/wp-content/uploads/2024/06/catalogo-Hunk160R4V.pdf',
        type: 'catalog'
      },
      'XPULSE 200T': {
        url: 'https://heromotos.com.co/wp-content/uploads/2023/09/Catalogo_Xpulse200T.pdf',
        type: 'catalog'
      },
      // DOBLE PROPÓSITO
      'XPULSE 200 ADVANCE': {
        url: 'https://heromotos.com.co/wp-content/uploads/2023/09/Catalogo_XpulseAdvance200FI.pdf',
        type: 'catalog'
      },
      'XPULSE 200 4V': {
        url: 'https://heromotos.com.co/wp-content/uploads/2024/04/Ficha-Tecnica-Xpulse-200-4v.pdf',
        type: 'catalog'
      },
      'XPULSE 200 PRO 4V': {
        url: 'https://heromotos.com.co/wp-content/uploads/2024/12/catalogoXpulsePro4V.pdf',
        type: 'catalog'
      },
      'XPULSE RALLY': {
        url: 'https://heromotos.com.co/wp-content/uploads/2025/02/XPULSE_RALLY_catalogo.pdf',
        type: 'catalog'
      },
      // SCOOTER
      'DASH 125 FI': {
        url: 'https://heromotos.com.co/wp-content/uploads/2023/09/Catalogo_Dash125-Fi.pdf',
        type: 'catalog'
      }
    }

    return sheets[modelName.toUpperCase()] || { type: 'unavailable', message: 'Próximamente disponible' }
  }

  const technicalSheet = getTechnicalSheetInfo(model.name)

  const handleTechnicalSheetClick = () => {
    if (technicalSheet.url) {
      window.open(technicalSheet.url, '_blank')
    }
  }

  // Iconos para características destacadas
  const featureIcons = [Wrench, Zap, Shield, Gauge, Fuel, Clock, Cog, Heart]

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

  const handlePromotionInquiry = () => {
    const whatsappNumber = "573152959977"
    const message = `Hola, me interesa conocer las promociones disponibles para la ${model.name}. ¿Podrían enviarme más información?`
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

  const promotions = [
    {
      id: 1,
      title: "Financiación 0% Interés",
      description: "Financia tu motocicleta Hero hasta 12 meses sin intereses. Aplican términos y condiciones.",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=600&fit=crop"
    },
    {
      id: 2,
      title: "Kit de Accesorios Gratis", 
      description: "Llévate un kit completo de accesorios originales Hero por la compra de tu motocicleta.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop"
    },
    {
      id: 3,
      title: "Mantenimiento Gratuito",
      description: "Primeros 3 mantenimientos gratuitos en nuestros talleres especializados.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop"
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header con logo restablecido */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-6 md:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo restablecido - Clicable para volver al inicio */}
            <button 
              onClick={onBack}
              className="flex items-center space-x-3 ml-2 transition-all duration-300 hover:scale-105"
            >
              <Logo size="xs" variant="light" />
              <div className="flex flex-col justify-center">
                <h1 className="text-base font-semibold text-brand-black uppercase leading-tight">Motos de los Andes</h1>
                <p className="text-xs text-gray-600 -mt-0.5 leading-tight">Concesionario Oficial Hero</p>
              </div>
            </button>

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
              <button 
                onClick={() => handleNavigateToHomeSection('ubicacion')}
                className="text-black text-sm font-normal hover:text-brand-red transition-colors"
              >
                Ubicación
              </button>
              
              {/* Social Media Buttons */}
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

              <Button 
                onClick={() => handleNavigateToHomeSection('contacto')}
                className="bg-black text-white hover:bg-[#e33332] transition-all duration-300 cursor-pointer ml-1"
              >
                Contáctanos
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
      
      {/* Hero Section with Overlay */}
      <section className="relative h-96 md:h-[500px] overflow-hidden mt-16">
        <ImageWithFallback
          src={model.images[0]}
          alt={`${model.name} hero image`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-wide drop-shadow-lg">
              {model.name}
            </h1>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-8 py-16">
        {/* Model Information - Two Columns */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Left Column - Visor específico por modelo */}
          <div className="space-y-8">
            {/* Renderizar visor específico para ECO 100 o visor genérico para otros modelos */}
            {model.name.toUpperCase() === 'ECO 100' ? (
              <Eco100Viewer modelName={model.name} />
            ) : (
              <>
                {/* Vista 360° genérica */}
                <Viewer360 
                  modelName={model.name}
                  images={model.images}
                />
                
                {/* Selector de Colores genérico */}
                <ColorSelector 
                  modelName={model.name}
                />
              </>
            )}
          </div>

          {/* Right Column - Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-semibold text-brand-black mb-4 uppercase">
                {model.name}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {model.longDescription}
              </p>
              
              {/* Precio y información */}
              <div className="border-l-4 border-brand-red pl-4 mb-6">
                <div className="text-4xl font-bold text-brand-red mb-3">
                  {model.price}
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Precio de referencia — Sujeto a cambios sin previo aviso. Consulta disponibilidad con un asesor autorizado.
                </p>
                <Button 
                  onClick={handleQuoteRequest}
                  className="w-full bg-[#e33332] hover:bg-red-700 text-white font-semibold"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Solicita Cotización
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Nuevas Secciones: Características y Especificaciones CON ANIMACIONES */}
        <div className="space-y-16 mb-20">
          {/* Características Destacadas CON ANIMACIONES */}
          <div className="bg-gray-50 rounded-xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-lg border border-gray-200">
            <h3 className="text-2xl font-bold text-brand-black uppercase mb-6 text-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Características Destacadas
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed mb-8 text-center max-w-4xl mx-auto">
              Esta motocicleta combina potencia, eficiencia y diseño para brindar una experiencia de conducción inigualable en la ciudad o en carretera.
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {model.features.map((feature, index) => {
                const IconComponent = featureIcons[index % featureIcons.length]
                return (
                  <div 
                    key={`${model.name}-detail-feature-${index}`}
                    className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md group cursor-pointer"
                  >
                    <IconComponent 
                      size={20} 
                      className="text-brand-red transition-all duration-300 group-hover:scale-110" 
                    />
                    <span className="text-gray-700 font-medium transition-all duration-300 group-hover:scale-105">
                      {feature}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Especificaciones Técnicas CON ANIMACIONES */}
          <div className="bg-white border border-gray-200 rounded-xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <h3 className="text-2xl font-semibold text-brand-black uppercase mb-8 text-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Especificaciones Técnicas
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="space-y-6">
                <div className="border-b border-gray-200 pb-4">
                  <h4 className="font-semibold text-brand-black mb-2">Motor</h4>
                  <p className="text-gray-600">{model.specifications.motor}</p>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <h4 className="font-semibold text-brand-black mb-2">Cilindrada</h4>
                  <p className="text-gray-600">{model.specifications.cilindrada}</p>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <h4 className="font-semibold text-brand-black mb-2">Potencia</h4>
                  <p className="text-gray-600">{model.specifications.potencia}</p>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <h4 className="font-semibold text-brand-black mb-2">Consumo</h4>
                  <p className="text-gray-600">{model.specifications.consumo}</p>
                </div>
                <div className="pb-4">
                  <h4 className="font-semibold text-brand-black mb-2">Tanque</h4>
                  <p className="text-gray-600">{model.specifications.tanque}</p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="border-b border-gray-200 pb-4">
                  <h4 className="font-semibold text-brand-black mb-2">Transmisión</h4>
                  <p className="text-gray-600">{model.specifications.transmision}</p>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <h4 className="font-semibold text-brand-black mb-2">Peso</h4>
                  <p className="text-gray-600">{model.specifications.peso}</p>
                </div>
                <div className="border-b border-gray-200 pb-4">
                  <h4 className="font-semibold text-brand-black mb-2">Frenos</h4>
                  <p className="text-gray-600">{model.specifications.frenos}</p>
                </div>
                <div className="pb-4">
                  <h4 className="font-semibold text-brand-black mb-2">Suspensión</h4>
                  <p className="text-gray-600">{model.specifications.suspension}</p>
                </div>
              </div>
            </div>

            {/* Ficha técnica descargar */}
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="mb-4">
                <Download className="w-8 h-8 text-brand-red mx-auto mb-2" />
                <h4 className="font-semibold text-brand-black">
                  {technicalSheet.type === 'catalog' ? 'Catálogo Técnico' : 
                   technicalSheet.type === 'manual' ? 'Manual de Usuario' : 'Documentación'}
                </h4>
              </div>
              
              {technicalSheet.type !== 'unavailable' ? (
                <div>
                  <p className="text-gray-600 mb-4">
                    {technicalSheet.message || 'Descarga la información técnica completa de este modelo'}
                  </p>
                  <Button 
                    onClick={handleTechnicalSheetClick}
                    variant="outline"
                    className="border-brand-red text-brand-red hover:bg-brand-red hover:text-white"
                  >
                    <Download size={16} className="mr-2" />
                    Descargar PDF
                  </Button>
                </div>
              ) : (
                <div>
                  <p className="text-gray-500 mb-4 flex items-center justify-center gap-2">
                    <AlertCircle size={16} />
                    {technicalSheet.message}
                  </p>
                  <Button 
                    onClick={handleWhatsAppContact}
                    variant="outline"
                    className="border-brand-red text-brand-red hover:bg-brand-red hover:text-white"
                  >
                    <MessageCircle size={16} className="mr-2" />
                    Consultar Información
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Promociones destacadas */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-brand-black uppercase mb-12 text-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Promociones Especiales
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {promotions.map((promo) => (
              <Card key={promo.id} className="promotion-card overflow-hidden border-2 border-gray-200 hover:border-brand-red cursor-pointer">
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={promo.image}
                    alt={promo.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h4 className="font-bold text-brand-black mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {promo.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {promo.description}
                  </p>
                  <Button 
                    onClick={handlePromotionInquiry}
                    variant="outline"
                    size="sm"
                    className="w-full border-brand-red text-brand-red hover:bg-brand-red hover:text-white"
                  >
                    Más información
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action Final */}
        <div className="bg-gradient-to-r from-brand-black to-gray-800 rounded-xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            ¿Listo para hacer tuya la {model.name}?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Contacta con nuestros asesores especializados y obtén la mejor oferta para tu nueva motocicleta Hero.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handleWhatsAppContact}
              size="lg"
              className="bg-[#e33332] hover:bg-red-700 text-white px-8 py-4"
            >
              <MessageCircle size={20} className="mr-2" />
              Contacto WhatsApp
            </Button>
            <Button 
              onClick={handleQuoteRequest}
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-brand-black px-8 py-4"
            >
              Solicitar Cotización
            </Button>
          </div>
        </div>
      </div>

      {/* Footer con funcionalidad completa */}
      <Footer 
        onNavigateToPromociones={onNavigateToPromociones}
        onNavigateToSection={onNavigateToSection}
        currentView="model-detail"
      />
      
      {/* Botón flotante de WhatsApp */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={handleWhatsAppContact}
          className="group bg-black hover:bg-[#e33332] text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
        >
          <MessageCircle size={24} />
          <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-black text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Escríbenos sobre {model.name}
          </span>
        </button>
      </div>
    </div>
  )
}