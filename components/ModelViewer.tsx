'use client'

import { useState, useRef, useEffect } from 'react'
import { ImageWithFallback } from './figma/ImageWithFallback'

interface ModelViewerProps {
  modelName: string
  images360?: string[]
  colorOptions?: ColorOption[]
}

interface ColorOption {
  id: string
  name: string
  colorCode: string
  image: string
  gradient?: string
}

export function ModelViewer({ modelName, images360 = [], colorOptions = [] }: ModelViewerProps) {
  const [currentAngle, setCurrentAngle] = useState(0)
  const [selectedColor, setSelectedColor] = useState(colorOptions[0]?.id || 'default')
  const [isDragging, setIsDragging] = useState(false)
  const [lastX, setLastX] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  // Imágenes 360° por defecto si no se proporcionan
  const defaultImages360 = [
    `https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop&crop=center`,
    `https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?w=800&h=600&fit=crop&crop=center`,
    `https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop&crop=center`,
    `https://images.unsplash.com/photo-1607855822628-8081a1ac6c7b?w=800&h=600&fit=crop&crop=center`,
    `https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800&h=600&fit=crop&crop=center`,
    `https://images.unsplash.com/photo-1606889464198-fcaac6ffaed0?w=800&h=600&fit=crop&crop=center`,
  ]

  // Colores por defecto si no se proporcionan
  const defaultColors: ColorOption[] = [
    {
      id: 'negro-rojo',
      name: 'Negro/Rojo',
      colorCode: '#1a1a1a',
      gradient: 'linear-gradient(45deg, #1a1a1a 50%, #d80027 50%)',
      image: defaultImages360[0]
    },
    {
      id: 'gris',
      name: 'Gris',
      colorCode: '#6B7280',
      image: defaultImages360[1]
    }
  ]

  const viewer360Images = images360.length > 0 ? images360 : defaultImages360
  const availableColors = colorOptions.length > 0 ? colorOptions : defaultColors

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

  // Imagen a mostrar: si está en modo del primer color, mostrar imagen 360°; si no, mostrar imagen del color
  const displayImage = selectedColor === availableColors[0]?.id ? viewer360Images[currentImageIndex] : currentColor.image

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid lg:grid-cols-3 gap-8 items-center">
        {/* Selector de colores - Izquierda */}
        <div className="lg:order-1 order-2">
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-brand-black text-center lg:text-left">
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
              key={`${modelName}-${selectedColor}-${currentImageIndex}`}
            />

            {/* Puntos de navegación - Solo para el primer color (modo 360°) */}
            {selectedColor === availableColors[0]?.id && (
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
          </div>
        </div>
      </div>


    </div>
  )
}