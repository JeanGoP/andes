import image_dad73cfdab81c19959e71defd1f58b8fb9cf5a62 from 'figma:asset/dad73cfdab81c19959e71defd1f58b8fb9cf5a62.png';
import image_a2654db04797f7d0e8db73952b8c46f1f8210f7f from 'figma:asset/a2654db04797f7d0e8db73952b8c46f1f8210f7f.png';
import image_4d1f966f890934b065452cb923ce018df6c56be3 from 'figma:asset/4d1f966f890934b065452cb923ce018df6c56be3.png';
import image_033049ed4ef5e540f717c8e6d3f03235f039ec9e from 'figma:asset/033049ed4ef5e540f717c8e6d3f03235f039ec9e.png';
import image_70b34074a2fc20866b76fa4644d6646a65df0788 from 'figma:asset/70b34074a2fc20866b76fa4644d6646a65df0788.png';
import image_071dcb4f0c09fe296cfd915785c719e557e5f64f from 'figma:asset/071dcb4f0c09fe296cfd915785c719e557e5f64f.png';
import image_8af877a0c3d4962f587649bbe342e4e0774cc297 from 'figma:asset/8af877a0c3d4962f587649bbe342e4e0774cc297.png';
import image_f20edd2db196816920d67d9426210dfc46c44154 from 'figma:asset/f20edd2db196816920d67d9426210dfc46c44154.png';
import image_af96f620db9d2937933289663b785ae024543818 from 'figma:asset/af96f620db9d2937933289663b785ae024543818.png';
import image_10c02bdfcde255afee1a663e4afea5795102349a from 'figma:asset/10c02bdfcde255afee1a663e4afea5795102349a.png';
import image_fd29af550177d1810df5e3bb3ff3787fbe4ce076 from 'figma:asset/fd29af550177d1810df5e3bb3ff3787fbe4ce076.png';
import image_465f3ff8299855f8b37e986c79ffbc08c4ff77ea from 'figma:asset/465f3ff8299855f8b37e986c79ffbc08c4ff77ea.png';
import image_7fadfbbf878c62456312830930d738caa84a94b1 from 'figma:asset/7fadfbbf878c62456312830930d738caa84a94b1.png';
import image_de27e71044ef7eb0a0112b818b360991b6cfb3d7 from 'figma:asset/de27e71044ef7eb0a0112b818b360991b6cfb3d7.png';
'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react'

// Importar imágenes originales con mayor diversidad
import newImage1 from 'figma:asset/20d57dd4ced56183833be2121cf0eb4101128720.png'
import newImage2 from 'figma:asset/07c666d091c7ad46baf9dd50b73636d687e2a753.png'
import newImage3 from 'figma:asset/3025a1e2287ae56d0617b4529b3aa30f679cd568.png'
import exampleImage1 from 'figma:asset/6ff11067a2846c57971a583594cdfda8b7e7a728.png'
import exampleImage2 from 'figma:asset/7c1e660ca824e8d2b6a1c40295dccad9e5c2658e.png'
import exampleImage3 from 'figma:asset/9eb5badf9f1c26a4329566c2aae72018040a081d.png'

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

interface ModelsSectionProps {
  onModelSelect: (model: Model) => void
}

export function ModelsSection({ onModelSelect }: ModelsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [showAllModels, setShowAllModels] = useState(false)

  // Base de datos de modelos Hero - CON IMÁGENES DE PORTADA REEMPLAZADAS
  const models: Model[] = [
    {
      id: 1,
      name: "ECO 100",
      category: "Trabajo",
      images: [newImage1, newImage2, newImage3], // ECO 100 MANTIENE SU IMAGEN ORIGINAL
      description: "Diseñada para el trabajo diario con máxima eficiencia",
      longDescription: "La Hero ECO 100 es la motocicleta perfecta para quienes buscan eficiencia y economía en sus desplazamientos diarios. Con un motor de 97.2cc y un consumo excepcional de combustible, esta motocicleta está diseñada para el trabajo y la ciudad, ofreciendo confiabilidad y durabilidad en cada kilómetro.",
      specifications: {
        motor: "Monocilíndrico 4T OHC",
        cilindrada: "97.2 cc",
        potencia: "7.9 HP @ 8000 rpm",
        consumo: "70 km/l",
        tanque: "9.5 litros",
        transmision: "4 velocidades",
        peso: "99 kg",
        frenos: "Tambor 130mm (D/T)",
        suspension: "Telescópica / Doble amortiguador"
      },
      features: [
        "Motor de alta eficiencia",
        "Bajo consumo de combustible",
        "Diseño ergonómico",
        "Fácil mantenimiento"
      ],
      price: "$4.390.000"
    },
    {
      id: 2,
      name: "ECO T",
      category: "Trabajo",
      images: [image_de27e71044ef7eb0a0112b818b360991b6cfb3d7, newImage1, newImage3],
      description: "La solución económica para el transporte urbano",
      longDescription: "Hero ECO T combina economía y practicidad en una motocicleta diseñada específicamente para el trabajo urbano. Su motor eficiente y su diseño robusto la convierten en la compañera ideal para repartidores y trabajadores que necesitan un transporte confiable y económico.",
      specifications: {
        motor: "Monocilíndrico 4T OHC",
        cilindrada: "97.2 cc",
        potencia: "7.9 HP @ 8000 rpm",
        consumo: "72 km/l",
        tanque: "9.5 litros",
        transmision: "4 velocidades",
        peso: "98 kg",
        frenos: "Tambor 130mm (D/T)",
        suspension: "Telescópica / Doble amortiguador"
      },
      features: [
        "Excelente relación precio-calidad",
        "Consumo ultra eficiente",
        "Resistencia para uso comercial",
        "Mantenimiento económico"
      ],
      price: "$4.190.000"
    },
    {
      id: 3,
      name: "ECO DELUXE CLÁSICA",
      category: "Trabajo",
      images: [image_7fadfbbf878c62456312830930d738caa84a94b1, exampleImage2, exampleImage3],
      description: "Elegancia clásica con eficiencia moderna",
      longDescription: "La Hero ECO DELUXE CLÁSICA representa la perfecta combinación entre el diseño clásico atemporal y la tecnología moderna de Hero. Con líneas elegantes y acabados refinados, esta motocicleta ofrece una experiencia de conducción superior sin comprometer la eficiencia en el consumo.",
      specifications: {
        motor: "Monocilíndrico 4T OHC",
        cilindrada: "97.2 cc",
        potencia: "7.9 HP @ 8000 rpm",
        consumo: "68 km/l",
        tanque: "9.5 litros",
        transmision: "4 velocidades",
        peso: "101 kg",
        frenos: "Tambor 130mm (D/T)",
        suspension: "Telescópica / Doble amortiguador"
      },
      features: [
        "Diseño clásico elegante",
        "Acabados premium",
        "Conducción confortable",
        "Tecnología confiable"
      ],
      price: "$4.690.000"
    },
    {
      id: 4,
      name: "ECO DELUXE",
      category: "Trabajo",
      images: [image_465f3ff8299855f8b37e986c79ffbc08c4ff77ea, newImage3, exampleImage1],
      description: "La evolución del transporte eficiente",
      longDescription: "Hero ECO DELUXE lleva la eficiencia a un nuevo nivel con características mejoradas y un diseño más sofisticado. Ideal para usuarios que buscan una motocicleta confiable para uso diario con un toque de distinción y comodidad adicional.",
      specifications: {
        motor: "Monocilíndrico 4T OHC",
        cilindrada: "97.2 cc",
        potencia: "7.9 HP @ 8000 rpm",
        consumo: "69 km/l",
        tanque: "9.5 litros",
        transmision: "4 velocidades",
        peso: "100 kg",
        frenos: "Tambor 130mm (D/T)",
        suspension: "Telescópica / Doble amortiguador"
      },
      features: [
        "Características mejoradas",
        "Mayor comodidad",
        "Diseño sofisticado",
        "Excelente rendimiento"
      ],
      price: "$4.590.000"
    },
    {
      id: 5,
      name: "SPLENDOR XPRO",
      category: "Trabajo",
      images: [image_fd29af550177d1810df5e3bb3ff3787fbe4ce076, newImage1, newImage2],
      description: "Potencia y estilo para la ciudad moderna",
      longDescription: "La Hero SPLENDOR XPRO es una motocicleta que combina potencia, estilo y eficiencia. Diseñada para conductores que valoran el rendimiento y la estética, ofrece una experiencia de conducción dinámica ideal para trabajo y ciudad.",
      specifications: {
        motor: "Monocilíndrico 4T OHC",
        cilindrada: "97.2 cc",
        potencia: "8.1 HP @ 8000 rpm",
        consumo: "65 km/l",
        tanque: "11 litros",
        transmision: "4 velocidades",
        peso: "105 kg",
        frenos: "Disco 240mm (D) / Tambor 130mm (T)",
        suspension: "Telescópica / Monoshock"
      },
      features: [
        "Diseño deportivo moderno",
        "Freno de disco delantero",
        "Suspensión monoshock",
        "Panel de instrumentos digital"
      ],
      price: "$5.490.000"
    },
    {
      id: 6,
      name: "IGNITOR 5S",
      category: "Trabajo",
      images: [image_10c02bdfcde255afee1a663e4afea5795102349a, exampleImage2, newImage1],
      description: "Tecnología avanzada para el trabajo moderno",
      longDescription: "Hero IGNITOR 5S representa la evolución tecnológica en motocicletas de trabajo. Con características avanzadas y un diseño contemporáneo, está diseñada para satisfacer las demandas del trabajador moderno que busca rendimiento y tecnología.",
      specifications: {
        motor: "Monocilíndrico 4T OHC",
        cilindrada: "124.7 cc",
        potencia: "11.4 HP @ 8500 rpm",
        consumo: "55 km/l",
        tanque: "12 litros",
        transmision: "5 velocidades",
        peso: "120 kg",
        frenos: "Disco 240mm (D) / Disco 220mm (T)",
        suspension: "Telescópica / Monoshock"
      },
      features: [
        "Motor de 125cc de alta tecnología",
        "Frenos de disco en ambas ruedas",
        "Transmisión de 5 velocidades",
        "Sistema de arranque eléctrico"
      ],
      price: "$6.890.000"
    },
    {
      id: 7,
      name: "IGNITOR XTECH",
      category: "Trabajo",
      images: [image_af96f620db9d2937933289663b785ae024543818, newImage2, exampleImage3],
      description: "La máxima expresión tecnológica para trabajo",
      longDescription: "Hero IGNITOR XTECH lleva la tecnología de trabajo a su máximo exponente. Equipada con las últimas innovaciones de Hero MotoCorp, esta motocicleta ofrece una experiencia premium con características de conectividad y rendimiento superiores para uso profesional.",
      specifications: {
        motor: "Monocilíndrico 4T OHC",
        cilindrada: "124.7 cc",
        potencia: "11.6 HP @ 8500 rpm",
        consumo: "53 km/l",
        tanque: "12 litros",
        transmision: "5 velocidades",
        peso: "122 kg",
        frenos: "Disco 240mm (D) / Disco 220mm (T)",
        suspension: "Telescópica / Monoshock"
      },
      features: [
        "Conectividad Bluetooth",
        "Panel digital completo",
        "Tecnología XTech avanzada",
        "Diseño futurista"
      ],
      price: "$7.290.000"
    },
    {
      id: 8,
      name: "HUNK 125R",
      category: "Urbanas",
      images: [image_f20edd2db196816920d67d9426210dfc46c44154, exampleImage3, newImage2],
      description: "Robustez y potencia para cualquier desafío",
      longDescription: "Hero HUNK 125R está diseñada para conductores que buscan una motocicleta robusta y potente. Con un motor confiable y características de seguridad avanzadas, es perfecta para quienes necesitan versatilidad y rendimiento en sus desplazamientos urbanos.",
      specifications: {
        motor: "Monocilíndrico 4T OHC",
        cilindrada: "124.7 cc",
        potencia: "11.2 HP @ 8000 rpm",
        consumo: "56 km/l",
        tanque: "12.8 litros",
        transmision: "5 velocidades",
        peso: "118 kg",
        frenos: "Disco 240mm (D) / Tambor 130mm (T)",
        suspension: "Telescópica / Monoshock"
      },
      features: [
        "Diseño robusto y muscular",
        "Motor de alto rendimiento",
        "Excelente estabilidad",
        "Comodidad en trayectos largos"
      ],
      price: "$6.590.000"
    },
    {
      id: 9,
      name: "HUNK 150 XT",
      category: "Urbanas",
      images: [image_071dcb4f0c09fe296cfd915785c719e557e5f64f, newImage1, exampleImage3],
      description: "Potencia superior para experiencias extraordinarias",
      longDescription: "Hero HUNK 150 XT representa el equilibrio perfecto entre potencia y control. Con su motor de 150cc y características premium, está diseñada para motociclistas que exigen más de su experiencia de conducción sin comprometer la eficiencia.",
      specifications: {
        motor: "Monocilíndrico 4T OHC",
        cilindrada: "149.1 cc",
        potencia: "13.6 HP @ 8000 rpm",
        consumo: "50 km/l",
        tanque: "12.8 litros",
        transmision: "5 velocidades",
        peso: "128 kg",
        frenos: "Disco 240mm (D) / Disco 220mm (T)",
        suspension: "Telescópica / Monoshock"
      },
      features: [
        "Motor de 150cc potente",
        "Doble freno de disco",
        "Suspensión deportiva",
        "Instrumentación completa"
      ],
      price: "$7.690.000"
    },
    {
      id: 10,
      name: "HUNK 160R",
      category: "Urbanas",
      images: [image_8af877a0c3d4962f587649bbe342e4e0774cc297, exampleImage1, newImage3],
      description: "La revolución deportiva urbana",
      longDescription: "Hero HUNK 160R redefine el concepto de motocicleta deportiva urbana. Con tecnología de punta y un diseño agresivo, ofrece una experiencia de conducción emocionante mientras mantiene la practicidad necesaria para el uso diario en la ciudad.",
      specifications: {
        motor: "Monocilíndrico 4T OHC",
        cilindrada: "163 cc",
        potencia: "15.2 HP @ 8500 rpm",
        consumo: "48 km/l",
        tanque: "12.8 litros",
        transmision: "5 velocidades",
        peso: "132 kg",
        frenos: "Disco 276mm (D) / Disco 220mm (T)",
        suspension: "Telescópica / Monoshock"
      },
      features: [
        "Motor más potente de la serie",
        "Sistema de frenos avanzado",
        "Diseño deportivo agresivo",
        "Tecnología de inyección de combustible"
      ],
      price: "$8.290.000"
    },
    {
      id: 11,
      name: "HUNK 160R 4V",
      category: "Urbanas",
      images: [image_70b34074a2fc20866b76fa4644d6646a65df0788, newImage3, exampleImage1],
      description: "Máxima potencia con tecnología 4 válvulas",
      longDescription: "Hero HUNK 160R 4V representa la cúspide de la ingeniería Hero con su motor de 4 válvulas. Diseñada para entusiastas que buscan el máximo rendimiento, combina potencia excepcional con eficiencia y tecnología de vanguardia.",
      specifications: {
        motor: "Monocilíndrico 4T 4V OHC",
        cilindrada: "163 cc",
        potencia: "16.8 HP @ 8500 rpm",
        consumo: "46 km/l",
        tanque: "12.8 litros",
        transmision: "5 velocidades",
        peso: "135 kg",
        frenos: "Disco 276mm (D) / Disco 220mm (T)",
        suspension: "Telescópica / Monoshock"
      },
      features: [
        "Motor 4 válvulas de alto rendimiento",
        "Máxima potencia de la gama",
        "Tecnología de inyección avanzada",
        "Características premium"
      ],
      price: "$9.190.000"
    },
    {
      id: 12,
      name: "XPULSE 200 4V",
      category: "Doble propósito",
      images: [image_033049ed4ef5e540f717c8e6d3f03235f039ec9e, exampleImage2, newImage3],
      description: "Aventura sin límites en cualquier terreno",
      longDescription: "Hero XPULSE 200 4V es la motocicleta de aventura definitiva, diseñada para conquistar tanto carreteras como senderos. Con su motor de 4 válvulas y características off-road, es perfecta para motociclistas que buscan versatilidad y emoción en cada viaje.",
      specifications: {
        motor: "Monocilíndrico 4T 4V OHC",
        cilindrada: "199.6 cc",
        potencia: "18.9 HP @ 8500 rpm",
        consumo: "40 km/l",
        tanque: "13 litros",
        transmision: "5 velocidades",
        peso: "154 kg",
        frenos: "Disco 276mm (D) / Disco 220mm (T)",
        suspension: "Telescópica largo recorrido / Monoshock ajustable"
      },
      features: [
        "Diseño adventure completo",
        "Suspensión de largo recorrido",
        "Protecciones off-road",
        "Ruedas de radios con llantas mixtas"
      ],
      price: "$11.890.000"
    },
    {
      id: 13,
      name: "XPULSE 200 PRO 4V",
      category: "Doble propósito",
      images: [image_4d1f966f890934b065452cb923ce018df6c56be3, newImage2, exampleImage2],
      description: "La evolución profesional de la aventura",
      longDescription: "Hero XPULSE 200 PRO 4V eleva la experiencia adventure a nivel profesional. Con mejoras específicas para uso intensivo off-road y características premium, es la elección de motociclistas serios que buscan explorar los límites de la aventura.",
      specifications: {
        motor: "Monocilíndrico 4T 4V OHC",
        cilindrada: "199.6 cc",
        potencia: "19.1 HP @ 8500 rpm",
        consumo: "38 km/l",
        tanque: "13 litros",
        transmision: "5 velocidades",
        peso: "157 kg",
        frenos: "Disco 276mm (D) / Disco 220mm (T)",
        suspension: "Telescópica ajustable / Monoshock completamente ajustable"
      },
      features: [
        "Suspensión completamente ajustable",
        "Neumáticos especializados off-road",
        "Protecciones profesionales",
        "Instrumentación adventure completa"
      ],
      price: "$13.290.000"
    },
    {
      id: 14,
      name: "XPULSE RALLY",
      category: "Doble propósito",
      images: [image_a2654db04797f7d0e8db73952b8c46f1f8210f7f, exampleImage3, newImage1],
      description: "Diseñada para la competencia y la aventura extrema",
      longDescription: "Hero XPULSE RALLY representa la máxima expresión de la ingeniería adventure de Hero. Inspirada en las motocicletas de rally, combina tecnología de competencia con la confiabilidad Hero para aventureros que no aceptan límites.",
      specifications: {
        motor: "Monocilíndrico 4T 4V OHC",
        cilindrada: "199.6 cc",
        potencia: "19.5 HP @ 8500 rpm",
        consumo: "36 km/l",
        tanque: "15 litros",
        transmision: "5 velocidades con relaciones cortas",
        peso: "162 kg",
        frenos: "Disco 276mm (D) / Disco 220mm (T)",
        suspension: "Telescópica rally / Monoshock rally ajustable"
      },
      features: [
        "Configuración tipo rally",
        "Tanque de combustible extendido",
        "Suspensión de competencia",
        "Características extremas off-road"
      ],
      price: "$15.690.000"
    },
    {
      id: 15,
      name: "DASH 125 FI",
      category: "Scooter",
      images: [image_dad73cfdab81c19959e71defd1f58b8fb9cf5a62, newImage3, exampleImage1],
      description: "Comodidad urbana con estilo contemporáneo",
      longDescription: "Hero DASH 125 FI combina la comodidad de un scooter con el rendimiento de un motor de inyección. Diseñado para usuarios urbanos que valoran la practicidad, el estilo y la eficiencia en sus desplazamientos diarios por la ciudad.",
      specifications: {
        motor: "Monocilíndrico 4T OHC",
        cilindrada: "124.6 cc",
        potencia: "9.1 HP @ 7000 rpm",
        consumo: "50 km/l",
        tanque: "5.5 litros",
        transmision: "CVT automática",
        peso: "108 kg",
        frenos: "Disco 190mm (D) / Tambor 130mm (T)",
        suspension: "Telescópica / Doble amortiguador"
      },
      features: [
        "Transmisión automática CVT",
        "Inyección de combustible",
        "Amplio espacio de almacenamiento",
        "Diseño urbano moderno"
      ],
      price: "$6.790.000"
    }
  ]

  // Categorías disponibles
  const categories = ['Todos', 'Trabajo', 'Urbanas', 'Doble propósito', 'Scooter']

  // Filtrar modelos según la categoría seleccionada
  const filteredModels = selectedCategory === 'Todos' 
    ? models 
    : models.filter(model => model.category === selectedCategory)

  // Determinar cuántos modelos mostrar
  const modelsToShow = showAllModels ? filteredModels : filteredModels.slice(0, 6)
  const hasMoreModels = filteredModels.length > 6

  return (
    <section id="modelos" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        
        {/* Encabezado de la sección */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-brand-black mb-6">
            NUESTROS MODELOS
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre toda la gama de motocicletas Hero, diseñadas para cada estilo de vida y necesidad
          </p>
        </div>

        {/* Filtros de categoría */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              data-category={category.toLowerCase().replace(/\s+/g, '-')}
              onClick={() => {
                setSelectedCategory(category)
                setShowAllModels(false) // Reset mostrar más al cambiar categoría
              }}
              className={`px-4 py-2 sm:px-6 sm:py-3 rounded-full transition-all duration-300 font-semibold text-sm sm:text-base ${
                selectedCategory === category
                  ? 'bg-brand-red text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-700 hover:bg-brand-red hover:text-white shadow-md'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid de modelos - Optimizado para móvil */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {modelsToShow.map((model) => (
            <div
              key={model.id}
              className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {/* Imagen de portada */}
              <div className="relative h-44 sm:h-48 overflow-hidden">
                <ImageWithFallback
                  src={model.images[0]}
                  alt={model.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Etiqueta de categoría sobre la imagen */}
                <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
                  <span className="bg-brand-red text-white px-2 py-1 rounded-md text-xs font-medium">
                    {model.category}
                  </span>
                </div>
              </div>

              {/* Contenido de la tarjeta */}
              <div className="p-3 sm:p-4">
                {/* Nombre del modelo */}
                <h3 className="text-base sm:text-lg font-semibold text-brand-black mb-2 group-hover:text-brand-red transition-colors duration-300 line-clamp-2">
                  {model.name}
                </h3>
                
                {/* Descripción breve */}
                <p className="text-gray-600 text-xs sm:text-sm mb-3 line-clamp-2">
                  {model.description}
                </p>

                {/* Precio en rojo */}
                <div className="mb-3 sm:mb-4">
                  <span className="text-brand-red font-bold text-base sm:text-lg">
                    {model.price}
                  </span>
                </div>

                {/* Botón Ver detalles */}
                <Button
                  onClick={() => onModelSelect(model)}
                  className="w-full bg-brand-red hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-all duration-300 flex items-center justify-center gap-2 text-xs sm:text-sm min-h-[44px]"
                >
                  Ver detalles
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Botón Mostrar más/menos - ACTUALIZADO */}
        {hasMoreModels && (
          <div className="text-center mt-12">
            <Button
              onClick={() => setShowAllModels(!showAllModels)}
              variant="outline"
              className="bg-white border-2 border-brand-red text-brand-red hover:bg-brand-red hover:text-white px-6 py-2 text-sm font-medium rounded-lg transition-all duration-300 flex items-center justify-center gap-2 mx-auto"
            >
              {showAllModels ? (
                <>
                  <ChevronUp size={16} />
                  Mostrar Menos
                </>
              ) : (
                <>
                  <ChevronDown size={16} />
                  Mostrar Más
                </>
              )}
            </Button>
          </div>
        )}

        {/* Mensaje si no hay modelos */}
        {filteredModels.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No hay modelos disponibles en esta categoría
            </p>
          </div>
        )}
      </div>
    </section>
  )
}