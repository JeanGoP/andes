'use client'

import { useState, useRef, useEffect } from 'react'
import { ImageWithFallback } from './figma/ImageWithFallback'
// Primeras 3 imágenes del set 360° para ECO DELUXE
import ecoDeluxeImage1 from 'figma:asset/77d523f9223dc9b60ea4b0e16da5e68a101c583a.png'
import ecoDeluxeImage2 from 'figma:asset/a9f618bdb2c0c3b25c35c18326b292c0919a21c6.png'
import ecoDeluxeImage3 from 'figma:asset/eccea600b2c86d6be19b122050731ef7fca660f5.png'

interface EcoDeluxeViewerProps {
  modelName?: string
}

interface ColorOption {
  id: string
  name: string
  colorCode: string
  image: string
  gradient?: string
}

export function EcoDeluxeViewer({ modelName = "ECO DELUXE" }: EcoDeluxeViewerProps) {
  const [currentAngle, setCurrentAngle] = useState(0)
  const [selectedColor, setSelectedColor] = useState('negro-plata')
  const [isDragging, setIsDragging] = useState(false)
  const [lastX, setLastX] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  // Imágenes 360° para el ECO DELUXE - Set parcial de 3 imágenes (quedan 3 faltantes)
  const viewer360Images = [
    ecoDeluxeImage1,     // Ángulo 1: Lateral izquierdo
    ecoDeluxeImage2,     // Ángulo 2: Diagonal frontal
    ecoDeluxeImage3,     // Ángulo 3: Frontal
    ecoDeluxeImage1,     // Ángulo 4: Placeholder (pendiente imagen real)
    ecoDeluxeImage2,     // Ángulo 5: Placeholder (pendiente imagen real) 
    ecoDeluxeImage3,     // Ángulo 6: Placeholder (pendiente imagen real)
  ]

  // Colores específicos para ECO DELUXE
  const availableColors: ColorOption[] = [
    {
      id: 'negro-plata',
      name: 'Negro/Plata',
      colorCode: '#1a1a1a',
      gradient: 'linear-gradient(45deg, #1a1a1a 50%, #c0c0c0 50%)',
      image: ecoDeluxeImage1 // Imagen principal en negro/plata
    },
    {
      id: 'azul',
      name: 'Azul',
      colorCode: '#1E40AF',
      image: ecoDeluxeImage2 // Imagen en color azul
    },
    {
      id: 'rojo',
      name: 'Rojo',
      colorCode: '#d80027',
      image: ecoDeluxeImage3 // Imagen en color rojo
    }
  ]

  // Calcular índice de imagen basado en el ángulo
  const getImageIndex = (angle: number) => {
    const normalizedAngle = ((angle % 360) + 360) % 360
    const step = 360 / viewer360Images.length
    return Math.floor(normalizedAngle / step)
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setLastX(e.clientX)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    
    const deltaX = e.clientX - lastX
    const sensitivity = 0.8
    const newAngle = currentAngle + (deltaX * sensitivity)
    
    setCurrentAngle(newAngle)
    setLastX(e.clientX)
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  // Touch events para móviles
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true)
    setLastX(e.touches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return
    
    const deltaX = e.touches[0].clientX - lastX
    const sensitivity = 0.5
    const newAngle = currentAngle + (deltaX * sensitivity)
    
    setCurrentAngle(newAngle)
    setLastX(e.touches[0].clientX)
  }

  const handleTouchEnd = () => {
    setIsDragging(false)
  }

  // Prevenir selección de texto durante drag
  useEffect(() => {
    if (isDragging) {
      document.body.style.userSelect = 'none'
    } else {
      document.body.style.userSelect = ''
    }

    return () => {
      document.body.style.userSelect = ''
    }
  }, [isDragging])

  const currentImageIndex = getImageIndex(currentAngle)
  const currentColor = availableColors.find(color => color.id === selectedColor) || availableColors[0]

  // Imagen a mostrar: si está en modo color, mostrar imagen del color; si no, mostrar imagen 360°
  const displayImage = selectedColor !== 'negro-plata' ? currentColor.image : viewer360Images[currentImageIndex]

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid lg:grid-cols-3 gap-8 items-center">
        {/* Selector de colores - Izquierda */}
        <div className="lg:order-1 order-2">
          <div className="space-y-6">
            <h3 className="font-semibold text-brand-black text-center lg:text-left">
              Colores disponibles
            </h3>
            
            <div className="flex lg:flex-col flex-row gap-4 justify-center lg:justify-start">
              {availableColors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => setSelectedColor(color.id)}
                  className={`group flex lg:flex-row flex-col items-center lg:items-start p-4 rounded-xl transition-all duration-300 hover:scale-105 ${
                    selectedColor === color.id
                      ? 'bg-brand-red/10 shadow-lg'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  {/* Color circle */}
                  <div className={`w-12 h-12 rounded-full border-3 transition-all duration-300 lg:mr-3 mb-2 lg:mb-0 ${
                    selectedColor === color.id
                      ? 'border-brand-red shadow-lg scale-110'
                      : 'border-gray-300 group-hover:border-gray-400'
                  }`}>
                    {color.gradient ? (
                      <div
                        className="w-full h-full rounded-full"
                        style={{ background: color.gradient }}
                      />
                    ) : (
                      <div
                        className="w-full h-full rounded-full"
                        style={{ backgroundColor: color.colorCode }}
                      />
                    )}
                  </div>

                  {/* Nombre del color */}
                  <span className={`font-medium transition-colors duration-300 text-center lg:text-left ${
                    selectedColor === color.id
                      ? 'text-brand-red'
                      : 'text-gray-600 group-hover:text-gray-800'
                  }`}>
                    {color.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Visor principal - Centro */}
        <div className="lg:order-2 order-1 lg:col-span-2">
          <div 
            ref={containerRef}
            className={`relative aspect-[4/3] rounded-xl overflow-hidden shadow-xl bg-gray-100 ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            } select-none transition-shadow duration-300 hover:shadow-2xl`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <ImageWithFallback
              src={displayImage}
              alt={`${modelName} en color ${currentColor.name}`}
              className="w-full h-full object-cover transition-opacity duration-300"
              key={`eco-deluxe-${selectedColor}-${currentImageIndex}`}
            />

            {/* Instrucciones de uso - Solo para color negro/plata (modo 360°) */}
            {selectedColor === 'negro-plata' && !isDragging && (
              <div className="absolute top-4 left-4 bg-black/75 text-white px-3 py-2 rounded-lg text-sm backdrop-blur-sm">
                Arrastra para rotar 360°
              </div>
            )}

            {/* Puntos de navegación - Solo para color negro/plata (modo 360°) */}
            {selectedColor === 'negro-plata' && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <div className="flex space-x-2">
                  {viewer360Images.map((_, index) => (
                    <button
                      key={`angle-${index}`}
                      onClick={() => setCurrentAngle(index * (360 / viewer360Images.length))}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        currentImageIndex === index
                          ? 'bg-white scale-125 shadow-lg'
                          : 'bg-white/50 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Indicador de progreso del set de imágenes */}
            {selectedColor === 'negro-plata' && (
              <div className="absolute top-4 right-4 bg-black/75 text-white px-3 py-1 rounded-lg text-xs backdrop-blur-sm">
                Set: 3/6 imágenes
              </div>
            )}
          </div>
          
          {/* Información adicional para el modo 360° */}
          {selectedColor === 'negro-plata' && (
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-500">
                Vista {currentImageIndex + 1} de {viewer360Images.length} - Set parcial (3 imágenes reales + 3 pendientes)
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Información del color seleccionado */}
      <div className="mt-6 text-center">
        <p className="text-gray-600">
          Color seleccionado: <span className="font-semibold text-brand-black">{currentColor.name}</span>
        </p>
      </div>
    </div>
  )
}