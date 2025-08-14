'use client'

import { useState } from 'react'
import { Menu, X, Home, Car, Wrench, MapPin, Gift, MessageCircle } from 'lucide-react'

interface MobileNavigationProps {
  onNavigateToSection?: (section: string) => void
  onNavigateToPromociones?: () => void
  onNavigateToCotizacion?: () => void
  onBack?: () => void
  currentView?: 'home' | 'model-detail' | 'promociones' | 'cotizacion'
}

export function MobileNavigation({ 
  onNavigateToSection, 
  onNavigateToPromociones, 
  onNavigateToCotizacion,
  onBack, 
  currentView = 'home' 
}: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const handleNavigation = (section: string) => {
    if (section === 'inicio' && onBack) {
      onBack()
    } else if (section === 'promociones' && onNavigateToPromociones) {
      onNavigateToPromociones()
    } else if (section === 'cotizacion' && onNavigateToCotizacion) {
      onNavigateToCotizacion()
    } else if (onNavigateToSection) {
      onNavigateToSection(section)
    }
    setIsOpen(false)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }



  const openWhatsApp = () => {
    const whatsappNumber = "573152959977"
    const message = "Hola, tengo una consulta sobre las motocicletas Hero. ¿Podrían ayudarme?"
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
    setIsOpen(false)
  }

  return (
    <>
      {/* Mobile Menu Button - Solo visible en móviles - Idéntico al Header */}
      <div className="md:hidden">
        <button
          onClick={toggleMenu}
          className="text-gray-700"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay - Estilo EXACTAMENTE idéntico al Header principal */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 absolute top-16 left-0 right-0 z-40">
          <nav className="flex flex-col py-4">
            <button 
              onClick={() => handleNavigation('inicio')}
              className="text-left py-3 px-4 text-black font-normal hover:text-brand-red hover:bg-gray-50"
            >
              Inicio
            </button>
            <button 
              onClick={() => handleNavigation('modelos')}
              className="text-left py-3 px-4 text-black font-normal hover:text-brand-red hover:bg-gray-50"
            >
              Modelos
            </button>
            <button 
              onClick={() => handleNavigation('postventa')}
              className="text-left py-3 px-4 text-black font-normal hover:text-brand-red hover:bg-gray-50"
            >
              Postventa
            </button>
            <button 
              onClick={() => handleNavigation('ubicacion')}
              className="text-left py-3 px-4 text-black font-normal hover:text-brand-red hover:bg-gray-50"
            >
              Ubicación
            </button>
            <button 
              onClick={() => handleNavigation('promociones')}
              className="text-left py-3 px-4 text-black font-normal hover:text-brand-red hover:bg-gray-50"
            >
              Promociones
            </button>
            <button 
              onClick={() => handleNavigation('cotizacion')}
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
    </>
  )
}