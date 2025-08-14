'use client'

import { useState } from 'react'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { Palette, Check } from 'lucide-react'

interface ColorSelectorProps {
  modelName: string
}

interface ColorOption {
  id: string
  name: string
  colorCode: string
  image: string
  gradient?: string
}

export function ColorSelector({ modelName }: ColorSelectorProps) {
  const [selectedColor, setSelectedColor] = useState<string>('negro-rojo')

  // Colores disponibles por modelo
  const getModelColors = (modelName: string): ColorOption[] => {
    const defaultColors: ColorOption[] = [
      {
        id: 'negro-rojo',
        name: 'Negro/Rojo',
        colorCode: '#1a1a1a',
        gradient: 'linear-gradient(45deg, #1a1a1a 50%, #d80027 50%)',
        image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop&crop=center'
      },
      {
        id: 'retro',
        name: 'Retro',
        colorCode: '#8B4513',
        image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop&crop=center'
      },
      {
        id: 'gris',
        name: 'Gris',
        colorCode: '#6B7280',
        image: 'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?w=800&h=600&fit=crop&crop=center'
      },
      {
        id: 'azul',
        name: 'Azul',
        colorCode: '#1E3A8A',
        image: 'https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800&h=600&fit=crop&crop=center'
      }
    ]

    // Colores específicos por modelo
    const modelColors: Record<string, ColorOption[]> = {
      'ECO 100': [
        {
          id: 'negro-rojo',
          name: 'Negro/Rojo',
          colorCode: '#1a1a1a',
          gradient: 'linear-gradient(45deg, #1a1a1a 50%, #d80027 50%)',
          image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop&crop=center'
        },
        {
          id: 'gris-metalico',
          name: 'Gris Metálico',
          colorCode: '#8E8E93',
          image: 'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?w=800&h=600&fit=crop&crop=center'
        },
        {
          id: 'azul-clasico',
          name: 'Azul Clásico',
          colorCode: '#1E3A8A',
          image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop&crop=center'
        }
      ],
      'HUNK 160R': [
        {
          id: 'negro-deportivo',
          name: 'Negro Deportivo',
          colorCode: '#000000',
          image: 'https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800&h=600&fit=crop&crop=center'
        },
        {
          id: 'rojo-racing',
          name: 'Rojo Racing',
          colorCode: '#d80027',
          image: 'https://images.unsplash.com/photo-1607855822628-8081a1ac6c7b?w=800&h=600&fit=crop&crop=center'
        },
        {
          id: 'gris-titan',
          name: 'Gris Titán',
          colorCode: '#4B5563',
          image: 'https://images.unsplash.com/photo-1606889464198-fcaac6ffaed0?w=800&h=600&fit=crop&crop=center'
        },
        {
          id: 'azul-metalico',
          name: 'Azul Metálico',
          colorCode: '#1E40AF',
          image: 'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?w=800&h=600&fit=crop&crop=center'
        }
      ],
      'XPULSE 200T': [
        {
          id: 'verde-aventura',
          name: 'Verde Aventura',
          colorCode: '#059669',
          image: 'https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?w=800&h=600&fit=crop&crop=center'
        },
        {
          id: 'naranja-expedition',
          name: 'Naranja Expedition',
          colorCode: '#EA580C',
          image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop&crop=center'
        },
        {
          id: 'blanco-pearl',
          name: 'Blanco Pearl',
          colorCode: '#F8FAFC',
          image: 'https://images.unsplash.com/photo-1607855822628-8081a1ac6c7b?w=800&h=600&fit=crop&crop=center'
        }
      ]
    }

    return modelColors[modelName.toUpperCase()] || defaultColors
  }

  const availableColors = getModelColors(modelName)
  const currentColor = availableColors.find(color => color.id === selectedColor) || availableColors[0]

  return (
    <div className="space-y-6">
      {/* Título */}
      <div className="text-center">
        <h3 className="font-semibold text-brand-black mb-2 flex items-center justify-center gap-2">
          <Palette size={20} className="text-brand-red" />
          Colores Disponibles
        </h3>
        <p className="text-sm text-gray-600">
          Selecciona el color de tu preferencia
        </p>
      </div>

      {/* Imagen del color seleccionado */}
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg bg-gray-100">
        <ImageWithFallback
          src={currentColor.image}
          alt={`${modelName} en color ${currentColor.name}`}
          className="w-full h-full object-cover transition-all duration-500 ease-in-out"
          key={`color-${modelName}-${selectedColor}`}
        />
        
        {/* Overlay con nombre del color */}
        <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-2 rounded-md">
          <p className="font-medium">{currentColor.name}</p>
        </div>
      </div>

      {/* Selector de colores */}
      <div className="space-y-4">
        <p className="text-sm font-medium text-gray-700 text-center">
          Opciones de color disponibles:
        </p>
        
        <div className="flex flex-wrap gap-3 justify-center">
          {availableColors.map((color) => (
            <button
              key={color.id}
              onClick={() => setSelectedColor(color.id)}
              className={`group relative flex flex-col items-center p-3 rounded-xl transition-all duration-300 hover:scale-105 ${
                selectedColor === color.id
                  ? 'bg-brand-red/10 shadow-lg'
                  : 'bg-gray-50 hover:bg-gray-100 hover:shadow-md'
              }`}
            >
              {/* Color circle */}
              <div className={`relative w-12 h-12 rounded-full border-3 transition-all duration-300 ${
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
                
                {/* Check icon para color seleccionado */}
                {selectedColor === color.id && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white rounded-full p-1">
                      <Check size={16} className="text-brand-red" />
                    </div>
                  </div>
                )}
              </div>

              {/* Nombre del color */}
              <span className={`mt-2 text-xs font-medium transition-colors duration-300 ${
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

      {/* Información adicional */}
      <div className="bg-gray-50 rounded-lg p-4 text-center">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500">Color seleccionado</p>
            <p className="font-semibold text-brand-black">{currentColor.name}</p>
          </div>
          <div>
            <p className="text-gray-500">Opciones disponibles</p>
            <p className="font-semibold text-brand-black">{availableColors.length} colores</p>
          </div>
        </div>
        
        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            * Los colores pueden variar según la disponibilidad. Consulta con tu asesor.
          </p>
        </div>
      </div>
    </div>
  )
}