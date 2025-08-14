'use client'

import { useState, useRef, useEffect } from 'react'
import { ImageWithFallback } from './figma/ImageWithFallback'
import exampleImage1 from 'figma:asset/6ff11067a2846c57971a583594cdfda8b7e7a728.png'
import exampleImage2 from 'figma:asset/7c1e660ca824e8d2b6a1c40295dccad9e5c2658e.png'
import exampleImage3 from 'figma:asset/9eb5badf9f1c26a4329566c2aae72018040a081d.png'
// Nuevas imágenes para completar el set 360°
import eco100Image4 from 'figma:asset/20d57dd4ced56183833be2121cf0eb4101128720.png'
import eco100Image5 from 'figma:asset/07c666d091c7ad46baf9dd50b73636d687e2a753.png'
import eco100Image6 from 'figma:asset/3025a1e2287ae56d0617b4529b3aa30f679cd568.png'

interface Eco100ViewerProps {
  modelName?: string
}

interface ColorOption {
  id: string
  name: string
  colorCode: string
  image: string
  gradient?: string
}

export function Eco100Viewer({ modelName = "ECO 100" }: Eco100ViewerProps) {
  const [currentAngle, setCurrentAngle] = useState(0)
  const [selectedColor, setSelectedColor] = useState('negro-rojo')
  const [isDragging, setIsDragging] = useState(false)
  const [lastX, setLastX] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  // Imágenes 360° para el ECO 100 - Set completo de 6 imágenes
  const viewer360Images = [
    exampleImage1,   // Ángulo 1: Lateral izquierdo
    exampleImage2,   // Ángulo 2: Diagonal frontal izquierdo
    exampleImage3,   // Ángulo 3: Frontal
    eco100Image4,    // Ángulo 4: Diagonal frontal derecho
    eco100Image5,    // Ángulo 5: Lateral derecho
    eco100Image6,    // Ángulo 6: Trasero
  ]

  // Colores específicos para ECO 100
  const availableColors: ColorOption[] = [
    {
      id: 'negro-rojo',
      name: 'Negro/Rojo',
      colorCode: '#1a1a1a',
      gradient: 'linear-gradient(45deg, #1a1a1a 50%, #d80027 50%)',
      image: exampleImage1 // Imagen principal en negro/rojo
    },
    {
      id: 'retro',
      name: 'Retro',
      colorCode: '#8B4513',
      image: exampleImage2 // Imagen en color retro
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
  const displayImage = selectedColor !== 'negro-rojo' ? currentColor.image : viewer360Images[currentImageIndex]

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
              key={`eco100-${selectedColor}-${currentImageIndex}`}
            />

            {/* Instrucciones de uso - Solo para color negro/rojo (modo 360°) */}
            {selectedColor === 'negro-rojo' && !isDragging && (
              <div className="absolute top-4 left-4 bg-black/75 text-white px-3 py-2 rounded-lg text-sm backdrop-blur-sm">
                Arrastra para rotar 360°
              </div>
            )}

            {/* Puntos de navegación - Solo para color negro/rojo (modo 360°) */}
            {selectedColor === 'negro-rojo' && (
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
          
          {/* Información adicional para el modo 360° */}
          {selectedColor === 'negro-rojo' && (
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-500">
                Vista {currentImageIndex + 1} de {viewer360Images.length} - Experiencia 360° completa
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