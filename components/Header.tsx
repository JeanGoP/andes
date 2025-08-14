'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { Menu, X, MessageCircle } from 'lucide-react'
import { Logo } from './Logo'

interface HeaderProps {
  onNavigateToPromociones?: () => void
  onNavigateToCotizacion?: () => void
  onNavigateToSection?: (section: string) => void
  onNavigateToHome?: () => void
  currentView?: string
}

export function Header({ onNavigateToPromociones, onNavigateToCotizacion, onNavigateToSection, onNavigateToHome, currentView }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    // Si estamos en una subpágina, navegar a home primero
    if (currentView !== 'home') {
      if (onNavigateToHome) {
        onNavigateToHome()
      }
      // Luego hacer scroll a la sección
      setTimeout(() => {
        if (onNavigateToSection) {
          onNavigateToSection(sectionId)
        }
      }, 100)
    } else {
      // Si ya estamos en home, hacer scroll directo
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
    setIsMenuOpen(false)
  }

  const openWhatsApp = () => {
    const whatsappNumber = "573152959977"
    const message = "Hola, tengo una consulta sobre las motocicletas Hero. ¿Podrían ayudarme?"
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const handlePromociones = () => {
    if (onNavigateToPromociones) {
      onNavigateToPromociones()
    }
    setIsMenuOpen(false)
  }

  const handleCotizacion = () => {
    if (onNavigateToCotizacion) {
      onNavigateToCotizacion()
    }
    setIsMenuOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo - Clicable para ir al inicio */}
          <button 
            onClick={onNavigateToHome}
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
              onClick={() => scrollToSection('inicio')}
              className={`text-sm font-normal transition-colors ${
                currentView === 'home' ? 'text-brand-red border-b-2 border-brand-red pb-1' : 'text-black hover:text-brand-red'
              }`}
            >
              Inicio
            </button>
            <button 
              onClick={() => scrollToSection('modelos')}
              className="text-black text-sm font-normal hover:text-brand-red transition-colors"
            >
              Modelos
            </button>
            <button 
              onClick={() => scrollToSection('postventa')}
              className="text-black text-sm font-normal hover:text-brand-red transition-colors"
            >
              Postventa
            </button>
            <button 
              onClick={() => scrollToSection('ubicacion')}
              className="text-black text-sm font-normal hover:text-brand-red transition-colors"
            >
              Ubicación
            </button>
            <button 
              onClick={handlePromociones}
              className={`text-sm font-normal transition-colors ${
                currentView === 'promociones' ? 'text-brand-red border-b-2 border-brand-red pb-1' : 'text-black hover:text-brand-red'
              }`}
            >
              Promociones
            </button>
            <button 
              onClick={handleCotizacion}
              className={`text-sm font-normal transition-colors ${
                currentView === 'cotizacion' ? 'text-brand-red border-b-2 border-brand-red pb-1' : 'text-black hover:text-brand-red'
              }`}
            >
              Cotización
            </button>
            
            {/* WhatsApp Button */}
            <Button
              onClick={openWhatsApp}
              variant="outline"
              size="sm"
              className="header-social-btn flex items-center gap-2 px-3 py-2"
            >
              <MessageCircle size={14} />
              <span className="text-sm font-normal">WhatsApp</span>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <nav className="flex flex-col py-4">
              <button 
                onClick={() => scrollToSection('inicio')}
                className="text-left py-3 px-4 text-black font-normal hover:text-brand-red hover:bg-gray-50"
              >
                Inicio
              </button>
              <button 
                onClick={() => scrollToSection('modelos')}
                className="text-left py-3 px-4 text-black font-normal hover:text-brand-red hover:bg-gray-50"
              >
                Modelos
              </button>
              <button 
                onClick={() => scrollToSection('postventa')}
                className="text-left py-3 px-4 text-black font-normal hover:text-brand-red hover:bg-gray-50"
              >
                Postventa
              </button>
              <button 
                onClick={() => scrollToSection('ubicacion')}
                className="text-left py-3 px-4 text-black font-normal hover:text-brand-red hover:bg-gray-50"
              >
                Ubicación
              </button>
              <button 
                onClick={handlePromociones}
                className="text-left py-3 px-4 text-black font-normal hover:text-brand-red hover:bg-gray-50"
              >
                Promociones
              </button>
              <button 
                onClick={handleCotizacion}
                className="text-left py-3 px-4 text-black font-normal hover:text-brand-red hover:bg-gray-50"
              >
                Cotización
              </button>
              <button 
                onClick={openWhatsApp}
                className="text-left py-3 px-4 text-black font-normal hover:text-[#e33332] hover:bg-gray-50 flex items-center gap-2"
              >
                <MessageCircle size={16} />
                WhatsApp
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}