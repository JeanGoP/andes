import image_e1cd572962e907969f32f607d7c07262ceffeb63 from 'figma:asset/e1cd572962e907969f32f607d7c07262ceffeb63.png';
import image_94d1f59911d0dfd2724498f4af449809d23db18c from 'figma:asset/94d1f59911d0dfd2724498f4af449809d23db18c.png';
import image_c722f520ea6307644eaefe2d0fb5902e2fb8043b from 'figma:asset/c722f520ea6307644eaefe2d0fb5902e2fb8043b.png';
import image_c468d06355e9b73b45e5e138f1f0b2eede6c903d from 'figma:asset/c468d06355e9b73b45e5e138f1f0b2eede6c903d.png';
import image_a2a5ba5ebe363efcf3eb28779f1a12fadd7eed12 from 'figma:asset/a2a5ba5ebe363efcf3eb28779f1a12fadd7eed12.png';
import image_edbaf0b4ca3b973cf0b8e812fc772c872278d8d8 from 'figma:asset/edbaf0b4ca3b973cf0b8e812fc772c872278d8d8.png';
import image_62dbbf70c09aca14ba9dcdfac485d769d0606d45 from 'figma:asset/62dbbf70c09aca14ba9dcdfac485d769d0606d45.png';
import image_7f5db0081c0bb7fff92ec0bb5d914e401cea7ef7 from 'figma:asset/7f5db0081c0bb7fff92ec0bb5d914e401cea7ef7.png';
'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { MessageCircle, Gift } from 'lucide-react'
import { Logo } from './Logo'
import { Footer } from './Footer'
import { MobileNavigation } from './MobileNavigation'
import heroPromoImage from 'figma:asset/a6cd9e5c4c85136e67655a658f257d83d6e50532.png'
import mobilePromoImage from 'figma:asset/b34bb88d4762c559447dcd2cf6247d6c7c233318.png'

interface PromocionesPageProps {
  onBack?: () => void
  onNavigateToSection?: (section: string) => void
  onNavigateToPromociones?: () => void
  onNavigateToCotizacion?: () => void
}

export function PromocionesPage({ onBack, onNavigateToSection, onNavigateToPromociones, onNavigateToCotizacion }: PromocionesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('todas')

  const handleWhatsAppContact = () => {
    const whatsappNumber = "573152959977"
    const message = "Hola, me interesa conocer más información sobre las promociones disponibles en Motos de los Andes. ¿Podrían ayudarme?"
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const handlePromocionInquiry = (promocionTitle: string, model: string) => {
    const whatsappNumber = "573152959977"
    const message = `Hola, me interesa conocer más detalles sobre la promoción "${promocionTitle}" para el modelo ${model}. ¿Podrían enviarme más información?`
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const handleSolicitarCotizacion = (model: string) => {
    const whatsappNumber = "573152959977"
    const message = `Hola, me interesa solicitar una cotización para el modelo ${model} con las promociones disponibles. ¿Podrían ayudarme?`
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



  // Categorías de filtro
  const categories = [
    { id: 'todas', name: 'Todas' },
    { id: 'eco-100', name: 'Eco 100' },
    { id: 'hunk', name: 'Hunk' },
    { id: 'xpulse', name: 'Xpulse' },
    { id: 'dash', name: 'Dash' },
    { id: 'ignitor', name: 'Ignitor' },
    { id: 'splendor', name: 'Splendor' }
  ]

  // Promociones con formato vertical y objetos variados
  const promociones = [
    {
      id: 1,
      title: "Bono de matrícula ECO 100",
      model: "ECO 100",
      description: "Recibe un bono de $400.000 para gastos de matrícula al comprar tu ECO 100 nueva.",
      category: 'eco-100',
      image: image_62dbbf70c09aca14ba9dcdfac485d769d0606d45
    },
    {
      id: 2,
      title: "Kit protección HUNK",
      model: "HUNK 160R",
      description: "Kit completo de protección incluido: casco, guantes, rodilleras y chaleco reflectivo para tu HUNK.",
      category: 'hunk',
      image: image_edbaf0b4ca3b973cf0b8e812fc772c872278d8d8
    },
    {
      id: 3,
      title: "Financiación XPULSE",
      model: "XPULSE 200",
      description: "Financia tu XPULSE hasta en 24 meses con tasas de interés preferenciales.",
      category: 'xpulse',
      image: image_a2a5ba5ebe363efcf3eb28779f1a12fadd7eed12
    },
    {
      id: 4,
      title: "Descuento DASH",
      model: "DASH 110",
      description: "Aprovecha descuentos especiales de hasta $600.000 en tu nueva DASH 110.",
      category: 'dash',
      image: image_c468d06355e9b73b45e5e138f1f0b2eede6c903d
    },
    {
      id: 5,
      title: "Todo incluido IGNITOR",
      model: "IGNITOR 125",
      description: "IGNITOR + matrícula + SOAT + revisión técnica + primer mantenimiento incluido.",
      category: 'ignitor',
      image: image_c722f520ea6307644eaefe2d0fb5902e2fb8043b
    },
    {
      id: 6,
      title: "Plan familiar SPLENDOR",
      model: "SPLENDOR PLUS",
      description: "Compra dos SPLENDOR y obtén descuentos especiales para toda la familia.",
      category: 'splendor',
      image: "https://images.unsplash.com/photo-1621843687774-bcfa04aca0bc?w=1080&h=1350&fit=crop"
    },
    {
      id: 7,
      title: "Combo ECO estudiante",
      model: "ECO 100",
      description: "Promoción especial para estudiantes: ECO 100 con accesorios incluidos.",
      category: 'eco-100',
      image: image_94d1f59911d0dfd2724498f4af449809d23db18c
    },
    {
      id: 8,
      title: "HUNK Racing Edition",
      model: "HUNK 160R",
      description: "Edición especial HUNK con gráficos racing y accesorios deportivos incluidos.",
      category: 'hunk',
      image: image_e1cd572962e907969f32f607d7c07262ceffeb63
    }
  ]

  // Filtrar promociones según categoría seleccionada
  const filteredPromociones = selectedCategory === 'todas' 
    ? promociones 
    : promociones.filter(promo => promo.category === selectedCategory)

  return (
    <div className="min-h-screen bg-white">
      {/* Header consistente */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-6 md:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo - Clicable para volver al inicio */}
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
              <button 
                className="text-brand-red text-sm font-normal border-b-2 border-brand-red"
              >
                Promociones
              </button>
              <button 
                onClick={() => {
                  if (onNavigateToCotizacion) {
                    onNavigateToCotizacion()
                  }
                }}
                className="text-black text-sm font-normal hover:text-brand-red transition-colors"
              >
                Cotización
              </button>
              
              {/* WhatsApp Button */}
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
              onNavigateToCotizacion={onNavigateToCotizacion}
              onBack={onBack}
              currentView="promociones"
            />
          </div>
        </div>
      </header>
      
      {/* Encabezado visual Desktop: IMAGEN HORIZONTAL + overlay + título */}
      <section className="hidden md:block relative h-96 md:h-[500px] overflow-hidden mt-16">
        <img
          src={heroPromoImage}
          alt="Promociones Hero - Modo Ahorro"
          className="w-full h-full object-cover"
        />
        {/* Rectángulo con opacidad menor al 80% y modo multiply */}
        <div 
          className="absolute inset-0 bg-black"
          style={{ 
            opacity: 0.7, 
            mixBlendMode: 'multiply'
          }}
        ></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 
              className="text-4xl md:text-6xl uppercase tracking-wide"
              style={{ 
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 'bold',
                color: '#FFFFFF',
                textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))'
              }}
            >
              PROMOCIONES DISPONIBLES
            </h1>
          </div>
        </div>
      </section>

      {/* Encabezado visual Móvil: IMAGEN VERTICAL + overlay + título */}
      <section className="block md:hidden relative w-full overflow-hidden mt-16">
        {/* Contenedor al 100% del ancho sin márgenes laterales */}
        <div className="relative w-full" style={{ aspectRatio: '9/16' }}>
          <img
            src={mobilePromoImage}
            alt="Promociones Hero - Modo Ahorro"
            className="w-full h-full object-cover"
          />
          {/* Rectángulo gris oscuro con opacidad 30-40% */}
          <div 
            className="absolute inset-0 bg-gray-800"
            style={{ 
              opacity: 0.35
            }}
          ></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h1 
                className="text-3xl uppercase tracking-wide"
                style={{ 
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 'bold',
                  color: '#FFFFFF',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
                  filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.5))'
                }}
              >
                PROMOCIONES
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Cuerpo principal: Sección de promociones activas */}
      <div className="container mx-auto px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-brand-black mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Ofertas Especiales Hero
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Descubre las mejores promociones disponibles para tu próxima motocicleta Hero. 
            Ofertas limitadas por tiempo y stock disponible.
          </p>

          {/* Filtros por categoría */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 ${
                  selectedCategory === category.id
                    ? 'bg-brand-red text-white shadow-lg border-2 border-brand-red'
                    : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-brand-red hover:text-brand-red'
                }`}
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Tarjetas verticales de promociones */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {filteredPromociones.map((promocion) => (
            <Card 
              key={promocion.id} 
              className="promotion-card overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Imagen vertical formato post redes sociales */}
              <div className="aspect-[4/5] overflow-hidden">
                <ImageWithFallback
                  src={promocion.image}
                  alt={promocion.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              
              <CardContent className="p-5">
                {/* Nombre del modelo */}
                <div className="text-xs font-semibold text-brand-red mb-2 uppercase tracking-wide">
                  {promocion.model}
                </div>
                
                {/* Título de la promoción */}
                <h3 
                  className="text-lg text-brand-black mb-3 line-clamp-2"
                  style={{ 
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 600
                  }}
                >
                  {promocion.title}
                </h3>
                
                {/* Descripción corta */}
                <p className="text-gray-600 mb-5 text-sm leading-relaxed line-clamp-3">
                  {promocion.description}
                </p>
                
                {/* Botones de acción */}
                <div className="space-y-2">
                  <Button 
                    onClick={() => handleSolicitarCotizacion(promocion.model)}
                    className="cotizar-btn w-full"
                  >
                    <MessageCircle size={16} className="mr-2" />
                    Solicitar Cotización
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mensaje cuando no hay promociones filtradas */}
        {filteredPromociones.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-gray-600 mb-4">
              No hay promociones disponibles para esta categoría
            </h3>
            <p className="text-gray-500 mb-6">
              Selecciona otra categoría o contacta con nuestros asesores para más información.
            </p>
            <Button 
              onClick={() => setSelectedCategory('todas')}
              className="bg-brand-red hover:bg-red-700 text-white"
            >
              Ver todas las promociones
            </Button>
          </div>
        )}

        {/* Sección adicional informativa - MANTENER COMO ESTABA */}
        <div className="bg-gray-50 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-brand-black mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            ¿No encuentras lo que buscas?
          </h3>
          <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
            Nuestros asesores especializados están listos para ayudarte a encontrar la promoción perfecta 
            para tu nueva motocicleta Hero. Contáctanos directamente.
          </p>
          <Button 
            onClick={handleWhatsAppContact}
            className="bg-black hover:bg-[#e33332] text-white px-8 py-3 transition-all duration-300"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            <MessageCircle size={16} className="mr-2" />
            Contactar Asesor
          </Button>
        </div>

        {/* Términos y condiciones */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 max-w-3xl mx-auto leading-relaxed">
            * Las promociones están sujetas a disponibilidad de stock y pueden variar según la ubicación. 
            Válidas hasta agotar existencias o hasta las fechas indicadas. No acumulables con otras ofertas. 
            Consulta términos y condiciones específicos con nuestros asesores autorizados. 
            Aplican restricciones según modelo y configuración.
          </p>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={handleWhatsAppContact}
          className="group bg-black hover:bg-[#e33332] text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
        >
          <MessageCircle size={24} />
          <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-black text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Escríbenos
          </span>
        </button>
      </div>

      <Footer 
        onNavigateToPromociones={() => {}} 
        onNavigateToCotizacion={onNavigateToCotizacion}
        onNavigateToSection={handleNavigateToHomeSection}
        currentView="promociones"
      />
    </div>
  )
}