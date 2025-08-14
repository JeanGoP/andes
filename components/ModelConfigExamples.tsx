// Este archivo contiene ejemplos de configuración para diferentes modelos
// Usar como referencia para configurar cada modelo específico

export const modelConfigurations = {
  'ECO 100': {
    images360: [
      // Estas imágenes deben reemplazarse por las reales de cada modelo
      'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop', // Frontal
      'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?w=800&h=600&fit=crop', // Lateral izquierdo
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop', // Trasera
      'https://images.unsplash.com/photo-1607855822628-8081a1ac6c7b?w=800&h=600&fit=crop', // Lateral derecho
      'https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800&h=600&fit=crop', // Diagonal frontal
      'https://images.unsplash.com/photo-1606889464198-fcaac6ffaed0?w=800&h=600&fit=crop', // Diagonal trasera
    ],
    colors: [
      {
        id: 'negro-rojo',
        name: 'Negro/Rojo',
        colorCode: '#1a1a1a',
        gradient: 'linear-gradient(45deg, #1a1a1a 50%, #d80027 50%)',
        image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop' // Reemplazar con imagen real
      },
      {
        id: 'retro',
        name: 'Retro',
        colorCode: '#8B4513',
        image: 'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?w=800&h=600&fit=crop' // Reemplazar con imagen real
      }
    ]
  },

  'ECO DELUXE': {
    images360: [
      // Set parcial de 3 imágenes reales + 3 placeholders
      'figma:asset/77d523f9223dc9b60ea4b0e16da5e68a101c583a.png', // Lateral izquierdo
      'figma:asset/a9f618bdb2c0c3b25c35c18326b292c0919a21c6.png', // Diagonal frontal
      'figma:asset/eccea600b2c86d6be19b122050731ef7fca660f5.png', // Frontal
      'figma:asset/77d523f9223dc9b60ea4b0e16da5e68a101c583a.png', // Placeholder - pendiente imagen real
      'figma:asset/a9f618bdb2c0c3b25c35c18326b292c0919a21c6.png', // Placeholder - pendiente imagen real
      'figma:asset/eccea600b2c86d6be19b122050731ef7fca660f5.png', // Placeholder - pendiente imagen real
    ],
    colors: [
      {
        id: 'negro-plata',
        name: 'Negro/Plata',
        colorCode: '#1a1a1a',
        gradient: 'linear-gradient(45deg, #1a1a1a 50%, #c0c0c0 50%)',
        image: 'figma:asset/77d523f9223dc9b60ea4b0e16da5e68a101c583a.png'
      },
      {
        id: 'azul',
        name: 'Azul',
        colorCode: '#1E40AF',
        image: 'figma:asset/a9f618bdb2c0c3b25c35c18326b292c0919a21c6.png'
      },
      {
        id: 'rojo',
        name: 'Rojo',
        colorCode: '#d80027',
        image: 'figma:asset/eccea600b2c86d6be19b122050731ef7fca660f5.png'
      }
    ]
  },

  'HUNK 160R': {
    images360: [
      'https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1607855822628-8081a1ac6c7b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1606889464198-fcaac6ffaed0?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop',
    ],
    colors: [
      {
        id: 'negro-deportivo',
        name: 'Negro Deportivo',
        colorCode: '#000000',
        image: 'https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800&h=600&fit=crop'
      },
      {
        id: 'rojo-racing',
        name: 'Rojo Racing',
        colorCode: '#d80027',
        image: 'https://images.unsplash.com/photo-1607855822628-8081a1ac6c7b?w=800&h=600&fit=crop'
      },
      {
        id: 'gris-titan',
        name: 'Gris Titán',
        colorCode: '#4B5563',
        image: 'https://images.unsplash.com/photo-1606889464198-fcaac6ffaed0?w=800&h=600&fit=crop'
      }
    ]
  },

  'XPULSE 200T': {
    images360: [
      'https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1607855822628-8081a1ac6c7b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1606889464198-fcaac6ffaed0?w=800&h=600&fit=crop',
    ],
    colors: [
      {
        id: 'verde-aventura',
        name: 'Verde Aventura',
        colorCode: '#059669',
        image: 'https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?w=800&h=600&fit=crop'
      },
      {
        id: 'naranja-expedition',
        name: 'Naranja Expedition',
        colorCode: '#EA580C',
        image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop'
      },
      {
        id: 'blanco-pearl',
        name: 'Blanco Pearl',
        colorCode: '#F8FAFC',
        image: 'https://images.unsplash.com/photo-1607855822628-8081a1ac6c7b?w=800&h=600&fit=crop'
      }
    ]
  }

  // Agregar configuraciones para otros modelos...
}

// Función helper para obtener configuración de un modelo
export const getModelConfiguration = (modelName: string) => {
  const config = modelConfigurations[modelName.toUpperCase() as keyof typeof modelConfigurations]
  
  if (!config) {
    // Configuración por defecto
    return {
      images360: [
        'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1607855822628-8081a1ac6c7b?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1606889464198-fcaac6ffaed0?w=800&h=600&fit=crop',
      ],
      colors: [
        {
          id: 'negro-rojo',
          name: 'Negro/Rojo',
          colorCode: '#1a1a1a',
          gradient: 'linear-gradient(45deg, #1a1a1a 50%, #d80027 50%)',
          image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop'
        },
        {
          id: 'gris',
          name: 'Gris',
          colorCode: '#6B7280',
          image: 'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?w=800&h=600&fit=crop'
        }
      ]
    }
  }
  
  return config
}