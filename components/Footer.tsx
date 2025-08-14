import { Instagram, MessageCircle, Phone, MapPin, Clock } from 'lucide-react'
import { Logo } from './Logo'

interface FooterProps {
  onNavigateToPromociones?: () => void
  onNavigateToCotizacion?: () => void
  onNavigateToSection?: (section: string) => void
  onNavigateToCategory?: (category: string) => void
  onNavigateToHome?: () => void
  currentView?: string
}

export function Footer({ 
  onNavigateToPromociones,
  onNavigateToCotizacion, 
  onNavigateToSection, 
  onNavigateToCategory,
  onNavigateToHome,
  currentView 
}: FooterProps) {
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
  }

  const handlePromociones = () => {
    if (onNavigateToPromociones) {
      onNavigateToPromociones()
    }
  }

  const handleCategoryNavigation = (category: string) => {
    // Si estamos en una subpágina, navegar a home primero
    if (currentView !== 'home') {
      if (onNavigateToHome) {
        onNavigateToHome()
      }
      // Luego hacer scroll a la sección y filtrar por categoría
      setTimeout(() => {
        if (onNavigateToSection) {
          onNavigateToSection('modelos')
        }
        setTimeout(() => {
          const categoryButton = document.querySelector(`[data-category="${category}"]`) as HTMLButtonElement
          if (categoryButton) {
            categoryButton.click()
          }
        }, 300)
      }, 100)
    } else {
      // Si ya estamos en home, ir directo a modelos y filtrar
      const element = document.getElementById('modelos')
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
        setTimeout(() => {
          const categoryButton = document.querySelector(`[data-category="${category}"]`) as HTMLButtonElement
          if (categoryButton) {
            categoryButton.click()
          }
        }, 500)
      }
    }
  }

  const openWhatsApp = () => {
    const whatsappNumber = "573152959977"
    const message = "Hola, tengo una consulta sobre las motocicletas Hero. ¿Podrían ayudarme?"
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const openInstagram = () => {
    window.open('https://www.instagram.com/hero.motosdelosandes/', '_blank')
  }

  return (
    <footer className="bg-brand-black text-white py-16">
      <div className="container mx-auto px-6 md:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="bg-white rounded-lg p-2">
                <Logo size="md" variant="light" />
              </div>
              <div>
                <h3 className="text-xl font-normal">Motos de los Andes</h3>
                <p className="text-sm text-gray-400">Concesionario Oficial Hero</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed text-sm text-justify">
              Tu destino confiable para encontrar la motocicleta Hero perfecta. 
              Ofrecemos calidad, servicio excepcional y experiencia incomparable en el mundo de las dos ruedas.
            </p>
            <div className="flex space-x-4">
              <button 
                onClick={openInstagram}
                className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-brand-red hover:scale-110 transition-all duration-300"
              >
                <Instagram size={20} />
              </button>
              <button 
                onClick={openWhatsApp}
                className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 hover:scale-110 transition-all duration-300"
              >
                <MessageCircle size={20} />
              </button>
            </div>
          </div>

          {/* Quick Links - AJUSTADO HACIA LA DERECHA */}
          <div className="space-y-4 lg:ml-8">
            <h4 className="text-lg font-normal text-brand-red">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('inicio')}
                  className="text-gray-300 hover:text-brand-red hover:underline transition-all duration-300 text-sm"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Inicio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('modelos')}
                  className="text-gray-300 hover:text-brand-red hover:underline transition-all duration-300 text-sm"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Modelos
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('postventa')}
                  className="text-gray-300 hover:text-brand-red hover:underline transition-all duration-300 text-sm"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Postventa
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('ubicacion')}
                  className="text-gray-300 hover:text-brand-red hover:underline transition-all duration-300 text-sm"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Ubicación
                </button>
              </li>
              <li>
                <button 
                  onClick={handlePromociones}
                  className="text-gray-300 hover:text-brand-red hover:underline transition-all duration-300 text-sm"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Promociones
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    if (onNavigateToCotizacion) {
                      onNavigateToCotizacion()
                    }
                  }}
                  className="text-gray-300 hover:text-brand-red hover:underline transition-all duration-300 text-sm"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Cotización
                </button>
              </li>
            </ul>
          </div>

          {/* Categorías de Modelos - NAVEGACIÓN FUNCIONAL ACTUALIZADA */}
          <div className="space-y-4">
            <h4 className="text-lg font-normal text-brand-red">Categorías de Modelos</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => handleCategoryNavigation('trabajo')}
                  className="text-gray-300 hover:text-brand-red hover:underline transition-all duration-300 cursor-pointer text-sm"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Trabajo
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleCategoryNavigation('urbanas')}
                  className="text-gray-300 hover:text-brand-red hover:underline transition-all duration-300 cursor-pointer text-sm"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Urbanas
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleCategoryNavigation('doble-proposito')}
                  className="text-gray-300 hover:text-brand-red hover:underline transition-all duration-300 cursor-pointer text-sm"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Doble Propósito
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleCategoryNavigation('scooter')}
                  className="text-gray-300 hover:text-brand-red hover:underline transition-all duration-300 cursor-pointer text-sm"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Scooter
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-normal text-brand-red">Información de Contacto</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone className="w-4 h-4 text-brand-red flex-shrink-0 mt-0.5" />
                <div className="text-gray-300">
                  <p className="text-sm">+57 315 295 9977</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-brand-red flex-shrink-0 mt-0.5" />
                <div className="text-gray-300">
                  <p className="text-sm">Bello, Medellín y Envigado, Antioquia</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-brand-red flex-shrink-0 mt-0.5" />
                <div className="text-gray-300 text-sm">
                  <p>Lunes a Viernes: 8:00 a.m. – 6:00 p.m.</p>
                  <p>Sábados: 8:00 a.m. – 1:00 p.m.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-xs">
              © 2025 Motos de los Andes. Todos los derechos reservados.
            </div>
            <div className="flex space-x-6 text-xs">
              <button className="text-gray-400 hover:text-brand-red transition-colors">
                Política de Privacidad
              </button>
              <button className="text-gray-400 hover:text-brand-red transition-colors">
                Términos y condiciones
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}