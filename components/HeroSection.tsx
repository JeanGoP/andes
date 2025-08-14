'use client'

import { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react'
import bannerHunk from 'figma:asset/3f993f43cc35f863c31be30135b2b77af7d5344e.png'
import bannerPulse from 'figma:asset/fd75956e0340c396c5560641375cf7c196297d2f.png'
import bannerAhorro from 'figma:asset/e3428cf897d7539c13809a503987470b046bda63.png'
// Imágenes verticales para móvil (9:16)
import mobileHunk from 'figma:asset/c733e272d59cfeac261341b37e1a20722ae682cd.png'
import mobileXpulse from 'figma:asset/d60a4f46ddc53d317cb32ea957cace05812838e5.png'
import mobileHunkNueva from 'figma:asset/eccb603f8aecb566e9570878de586b6db6e2c736.png'

interface HeroSectionProps {
  onNavigateToPromociones?: () => void
}

export function HeroSection({ onNavigateToPromociones }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Banners promocionales - Desktop (horizontal)
  const banners = [
    {
      id: 1,
      image: bannerHunk,
      alt: 'Hero Hunk 160R - Más Flow'
    },
    {
      id: 2,
      image: bannerPulse,
      alt: 'Hero X-Pulse 200 4V - La más potente y equipada'
    },
    {
      id: 3,
      image: bannerAhorro,
      alt: 'Modo Ahorro Hero - Bonos hasta $800.000'
    }
  ]

  // Banners móviles - Formato vertical 9:16
  const mobileBanners = [
    {
      id: 1,
      image: mobileHunk,
      alt: 'Hero Hunk 160R - Ahora con más Flow'
    },
    {
      id: 2,
      image: mobileXpulse,
      alt: 'Hero X-Pulse 200 4V - La más potente y equipada'
    },
    {
      id: 3,
      image: mobileHunkNueva,
      alt: 'Nueva Hero Hunk 160R 4V - A Fuego'
    }
  ]

  // Auto-play del slider cada 5 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [banners.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleContactClick = () => {
    const whatsappNumber = "573152959977"
    const message = "Hola, me gustaría obtener más información sobre las motocicletas Hero. ¿Podrían ayudarme?"
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <section id="inicio" className="relative pt-16">
      {/* Carrusel Desktop - Imágenes horizontales */}
      <div className="hidden md:block relative w-full h-[60vh] md:h-[75vh] lg:h-[85vh] overflow-hidden bg-gray-100">
        {/* Imágenes del slider desktop */}
        <div className="relative w-full h-full">
          {banners.map((banner, index) => (
            <div
              key={banner.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={banner.image}
                alt={banner.alt}
                className="w-full h-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        {/* Botones de navegación desktop */}
        <button
          onClick={prevSlide}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 bg-black/70 hover:bg-black text-white p-3 md:p-4 rounded-full transition-all duration-300 hover:scale-110"
          aria-label="Slide anterior"
        >
          <ChevronLeft size={24} className="md:w-6 md:h-6" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 bg-black/70 hover:bg-black text-white p-3 md:p-4 rounded-full transition-all duration-300 hover:scale-110"
          aria-label="Slide siguiente"
        >
          <ChevronRight size={24} className="md:w-6 md:h-6" />
        </button>

        {/* Indicadores de puntos desktop */}
        <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10 flex space-x-3 md:space-x-4">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 md:w-4 md:h-4 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-brand-red scale-125' 
                  : 'bg-white/70 hover:bg-white hover:scale-110'
              }`}
              aria-label={`Ir al slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Carrusel Móvil - Banner Principal Vertical Adaptativo */}
      <div className="block md:hidden relative w-full overflow-hidden bg-gray-100">
        {/* <!-- Carrusel Móvil - Banner Principal Vertical Adaptativo --> */}
        {/* Contenedor al 100% del ancho sin márgenes laterales */}
        <div className="relative w-full" style={{ aspectRatio: '9/16' }}>
          {/* Imágenes del slider móvil */}
          <div className="relative w-full h-full overflow-hidden">
            {mobileBanners.map((banner, index) => (
              <div
                key={`mobile-${banner.id}`}
                className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                  index === currentSlide ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={banner.image}
                  alt={banner.alt}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            ))}
          </div>

          {/* Botones de navegación móvil */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/70 hover:bg-black text-white p-2 rounded-full transition-all duration-300 hover:scale-110"
            aria-label="Slide anterior"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/70 hover:bg-black text-white p-2 rounded-full transition-all duration-300 hover:scale-110"
            aria-label="Slide siguiente"
          >
            <ChevronRight size={20} />
          </button>

          {/* Indicadores de puntos móvil */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex space-x-2">
            {mobileBanners.map((_, index) => (
              <button
                key={`mobile-dot-${index}`}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-brand-red scale-125' 
                    : 'bg-white/70 hover:bg-white hover:scale-110'
                }`}
                aria-label={`Ir al slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Contenido Principal debajo del slider */}
      <div className="bg-white py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-6 md:px-8 text-center">
          {/* Texto Principal - Todo en mayúsculas con "MOTOS DE LOS ANDES" en rojo */}
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-brand-black mb-2 leading-tight uppercase">
              TU MOTO IDEAL TE ESPERA EN
            </h1>
            <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-brand-red leading-tight uppercase">
              MOTOS DE LOS ANDES
            </h1>
          </div>

          {/* Botones de Acción */}
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 justify-center items-center max-w-4xl mx-auto">
            <Button
              onClick={() => scrollToSection('modelos')}
              variant="outline"
              size="lg"
              className="w-full md:w-auto border-brand-red text-brand-red hover:bg-brand-red hover:text-white transition-all duration-300 hover:scale-105 px-8 py-3"
            >
              Conoce nuestros modelos
            </Button>

            <Button
              onClick={handleContactClick}
              variant="outline"
              size="lg"
              className="w-full md:w-auto border-brand-red text-brand-red hover:bg-brand-red hover:text-white transition-all duration-300 hover:scale-105 px-8 py-3 flex items-center gap-2"
            >
              <MessageCircle size={18} />
              Contáctanos para más información
            </Button>

            <Button
              onClick={onNavigateToPromociones}
              variant="outline"
              size="lg"
              className="w-full md:w-auto border-brand-red text-brand-red hover:bg-brand-red hover:text-white transition-all duration-300 hover:scale-105 px-8 py-3"
            >
              Promociones
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}