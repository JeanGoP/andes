'use client'

import { useState } from 'react'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { ValuesSection } from './components/ValuesSection'
import { VideoSection } from './components/VideoSection'
import { ModelsSection } from './components/ModelsSection'
import { PostventaSection } from './components/PostventaSection'
import { UbicacionSection } from './components/UbicacionSection'
import { RepuestosSection } from './components/RepuestosSection'
import { AliadosFinancierosSection } from './components/AliadosFinancierosSection'
import { Footer } from './components/Footer'
import { ModelPage } from './components/ModelPage'
import { PromocionesPage } from './components/PromocionesPage'
import { CotizacionPage } from './components/CotizacionPage'
import { MessageCircle } from 'lucide-react'

interface Model {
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

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'model-detail' | 'promociones' | 'cotizacion'>('home')
  const [selectedModel, setSelectedModel] = useState<Model | null>(null)

  const handleModelSelect = (model: Model) => {
    setSelectedModel(model)
    setCurrentView('model-detail')
    // Scroll to top when navigating to model details
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBackToHome = () => {
    setCurrentView('home')
    setSelectedModel(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavigateToPromociones = () => {
    setCurrentView('promociones')
    setSelectedModel(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavigateToCotizacion = () => {
    setCurrentView('cotizacion')
    setSelectedModel(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavigateToSection = (section: string) => {
    setCurrentView('home')
    setSelectedModel(null)
    // Scroll to section after view change
    setTimeout(() => {
      const element = document.getElementById(section)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }, 100)
  }

  const handleWhatsAppContact = () => {
    const whatsappNumber = "573152959977"
    const message = "Hola, tengo una consulta sobre las motocicletas Hero. ¿Podrían ayudarme?"
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  // Renderizar página de promociones
  if (currentView === 'promociones') {
    return (
      <PromocionesPage 
        onBack={handleBackToHome}
        onNavigateToSection={handleNavigateToSection}
        onNavigateToPromociones={handleNavigateToPromociones}
        onNavigateToCotizacion={handleNavigateToCotizacion}
      />
    )
  }

  // Renderizar página de cotización
  if (currentView === 'cotizacion') {
    return (
      <CotizacionPage 
        onBack={handleBackToHome}
        onNavigateToSection={handleNavigateToSection}
        onNavigateToPromociones={handleNavigateToPromociones}
        onNavigateToCotizacion={handleNavigateToCotizacion}
      />
    )
  }

  // Renderizar página de detalles del modelo
  if (currentView === 'model-detail' && selectedModel) {
    return (
      <ModelPage 
        model={selectedModel} 
        onBack={handleBackToHome}
        onNavigateToSection={handleNavigateToSection}
        onNavigateToPromociones={handleNavigateToPromociones}
        onNavigateToCotizacion={handleNavigateToCotizacion}
      />
    )
  }

  // Renderizar página principal
  return (
    <div className="min-h-screen">
      <Header 
        onNavigateToPromociones={handleNavigateToPromociones}
        onNavigateToCotizacion={handleNavigateToCotizacion}
        onNavigateToSection={handleNavigateToSection}
        onNavigateToHome={handleBackToHome}
        currentView={currentView}
      />
      <main>
        <HeroSection onNavigateToPromociones={handleNavigateToPromociones} />
        <ValuesSection />
        <VideoSection />
        <ModelsSection onModelSelect={handleModelSelect} />
        <PostventaSection />
        <UbicacionSection />
        <RepuestosSection />
        <AliadosFinancierosSection />
      </main>
      <Footer 
        onNavigateToPromociones={handleNavigateToPromociones}
        onNavigateToCotizacion={handleNavigateToCotizacion}
        onNavigateToSection={handleNavigateToSection}
        onNavigateToHome={handleBackToHome}
        currentView={currentView}
      />
      
      {/* Botón flotante de WhatsApp para página inicial */}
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
    </div>
  )
}