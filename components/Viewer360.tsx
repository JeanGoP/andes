'use client'

import { useState, useRef, useEffect } from 'react'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { RotateCw, Move } from 'lucide-react'

interface Viewer360Props {
  modelName: string
  images?: string[]
}

export function Viewer360({ modelName, images }: Viewer360Props) {
  const [currentAngle, setCurrentAngle] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [lastX, setLastX] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  // Imágenes 360° por modelo (6 ángulos mínimo)
  const get360Images = (modelName: string) => {
    const defaultImages = [
      `https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?w=800&h=600&fit=crop&crop=center`, // Frontal
      `https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?w=800&h=600&fit=crop&crop=center`, // Lateral izquierdo
      `https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop&crop=center`, // Trasero
      `https://images.unsplash.com/photo-1607855822628-8081a1ac6c7b?w=800&h=600&fit=crop&crop=center`, // Lateral derecho
      `https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800&h=600&fit=crop&crop=center`, // Diagonal frontal
      `https://images.unsplash.com/photo-1606889464198-fcaac6ffaed0?w=800&h=600&fit=crop&crop=center`, // Diagonal trasero
    ]

    // Si se proporcionan imágenes personalizadas, úsalas
    if (images && images.length >= 6) {
      return images.slice(0, 6)
    }

    // Por modelo específico (placeholders únicos)
    const modelImages: Record<string, string[]> = {
      'ECO 100': [
        `https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop&crop=center`,
        `https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?w=800&h=600&fit=crop&crop=center`,
        `https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop&crop=center`,
        `https://images.unsplash.com/photo-1607855822628-8081a1ac6c7b?w=800&h=600&fit=crop&crop=center`,
        `https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800&h=600&fit=crop&crop=center`,
        `https://images.unsplash.com/photo-1606889464198-fcaac6ffaed0?w=800&h=600&fit=crop&crop=center`,
      ],
      'HUNK 160R': [
        `https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop&crop=center`,
        `https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?w=800&h=600&fit=crop&crop=center`,
        `https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800&h=600&fit=crop&crop=center`,
        `https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?w=800&h=600&fit=crop&crop=center`,
        `https://images.unsplash.com/photo-1607855822628-8081a1ac6c7b?w=800&h=600&fit=crop&crop=center`,
        `https://images.unsplash.com/photo-1606889464198-fcaac6ffaed0?w=800&h=600&fit=crop&crop=center`,
      ]
    }

    return modelImages[modelName.toUpperCase()] || defaultImages
  }

  const viewer360Images = get360Images(modelName)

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
    const sensitivity = 0.5 // Ajustar sensibilidad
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
    const sensitivity = 0.3 // Menor sensibilidad en móvil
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

  return (
    <div className="space-y-4">
      {/* Título y instrucciones */}
      <div className="text-center mb-4">
        <h3 className="font-semibold text-brand-black mb-2 flex items-center justify-center gap-2">
          <RotateCw size={20} className="text-brand-red" />
          Vista 360°
        </h3>
        <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
          <Move size={16} className="text-gray-400" />
          Haz clic y arrastra para girar
        </p>
      </div>

      {/* Visor 360° */}
      <div 
        ref={containerRef}
        className={`relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg bg-gray-100 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        } select-none transition-shadow duration-300 hover:shadow-xl`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <ImageWithFallback
          src={viewer360Images[currentImageIndex]}
          alt={`${modelName} vista 360° - ángulo ${currentImageIndex + 1}`}
          className="w-full h-full object-cover transition-opacity duration-200"
          key={`360-${modelName}-${currentImageIndex}`}
        />

        {/* Overlay con información del ángulo */}
        <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-md text-sm">
          {Math.round(((currentAngle % 360) + 360) % 360)}°
        </div>

        {/* Indicador de vista actual */}
        <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-md text-sm">
          {currentImageIndex + 1}/{viewer360Images.length}
        </div>

        {/* Overlay de instrucciones (aparece al hacer hover) */}
        <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="text-white text-center">
            <Move size={32} className="mx-auto mb-2" />
            <p className="text-sm font-medium">Arrastra para rotar</p>
          </div>
        </div>
      </div>

      {/* Indicadores de ángulo */}
      <div className="flex justify-center space-x-2">
        {viewer360Images.map((_, index) => (
          <button
            key={`angle-${index}`}
            onClick={() => setCurrentAngle(index * (360 / viewer360Images.length))}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentImageIndex === index
                ? 'bg-brand-red scale-125'
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>

      {/* Información técnica del visor */}
      <div className="bg-gray-50 rounded-lg p-4 text-center">
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-gray-500">Ángulo actual</p>
            <p className="font-semibold text-brand-black">{Math.round(((currentAngle % 360) + 360) % 360)}°</p>
          </div>
          <div>
            <p className="text-gray-500">Vista actual</p>
            <p className="font-semibold text-brand-black">{currentImageIndex + 1}/{viewer360Images.length}</p>
          </div>
          <div>
            <p className="text-gray-500">Resolución</p>
            <p className="font-semibold text-brand-black">360°</p>
          </div>
        </div>
      </div>
    </div>
  )
}