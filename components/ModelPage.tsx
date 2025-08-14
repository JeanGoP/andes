'use client'

import { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Slider } from './ui/slider'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { MessageCircle, ArrowLeft, MapPin, Wrench, Zap, Scale, Activity } from 'lucide-react'
import { Header } from './Header'
import { Footer } from './Footer'

// IMÁGENES TEMPORALES (a reemplazar con las del Google Drive)
import exampleImage1 from 'figma:asset/6ff11067a2846c57971a583594cdfda8b7e7a728.png'
import exampleImage2 from 'figma:asset/7c1e660ca824e8d2b6a1c40295dccad9e5c2658e.png'
import exampleImage3 from 'figma:asset/9eb5badf9f1c26a4329566c2aae72018040a081d.png'
import newImage1 from 'figma:asset/20d57dd4ced56183833be2121cf0eb4101128720.png'
import newImage2 from 'figma:asset/07c666d091c7ad46baf9dd50b73636d687e2a753.png'
import newImage3 from 'figma:asset/3025a1e2287ae56d0617b4529b3aa30f679cd568.png'

// NUEVAS IMÁGENES ESTÁTICAS PARA MODELOS SIN 360°
import ecoTStaticImage from 'figma:asset/831bbce3de35ce387ee281e17ad267bc9802ad0c.png'
import splendorXproStaticImage from 'figma:asset/b87d4545a05ead35d52c4c26c27f89827a053ff5.png'
import ignitorXtechStaticImage from 'figma:asset/acba437cfabed2603aac7c4f72fa6789cb7d89cc.png'

// NUEVAS IMÁGENES SPLENDOR XPRO VARIANTES DE COLOR
import splendorXproGrisAzulImage from 'figma:asset/51b5aa12e0ebc87dfd3d981319f6909fce659d50.png'
import splendorXproGrisAmarilloImage from 'figma:asset/d48ba831d35210cec66745bcc9fdfdfb582d2551.png'

// NUEVAS IMÁGENES DE COLORES ESPECÍFICOS
import eco100RetroImage from 'figma:asset/304015192c1fbb2f36ce8c43ca0c4af1caffee47.png'
import ecoDeluxeClassicaPurpleImage from 'figma:asset/45597adb6ce19d5d8dacf7fcd8ee811f15ee8c9b.png'
import ignitor5sBlueImage from 'figma:asset/249bfa7f5adf68f3d1614dc65a7ee9f67c05d1db.png'

// NUEVAS IMÁGENES 360° IGNITOR 5S - SET COMPLETO DE 6 IMÁGENES
import ignitor5s360_1 from 'figma:asset/452eb293193438212ee24cca1cff6e7ed4c057b3.png'
import ignitor5s360_2 from 'figma:asset/6b1377ee4baa222757b8d88e5fd02b1c4778ecbe.png'
import ignitor5s360_3 from 'figma:asset/1538d236cebe81487ce178a6eb25854d673a0755.png'
import ignitor5s360_4 from 'figma:asset/879f752f99c227c08e8abc3b2faf74586ef4d805.png'
import ignitor5s360_5 from 'figma:asset/104083bc82e14748067c2afc5c456e6f38480be8.png'
import ignitor5s360_6 from 'figma:asset/ba3dfa53b18c1c6a822134e0ad853905aa30efba.png'

// NUEVAS IMÁGENES 360° HUNK 125R - SET COMPLETO DE 6 IMÁGENES
import hunk125r360_1 from 'figma:asset/9eb6135777bfb8a85296744d8ed85458f844b47d.png'
import hunk125r360_2 from 'figma:asset/1bf906ce4f9cb1cb12c64a7e2a058dfe756e982c.png'
import hunk125r360_3 from 'figma:asset/a35d1095c31d3d4b2e66aba7297638e88dab1838.png'
import hunk125r360_4 from 'figma:asset/210e99a27f766fd47da1fa8326f371829b5e253e.png'
import hunk125r360_5 from 'figma:asset/e9baec288ac52e766dfcaed16b4327d54a72324e.png'
import hunk125r360_6 from 'figma:asset/b9971e4cd14ee85a49a12eda5f885b76e7df5f5f.png'

// NUEVAS IMÁGENES 360° HUNK 150 XT - SET COMPLETO DE 5 IMÁGENES
import hunk150xt360_1 from 'figma:asset/0e315e578d9ec926a75d21236e12363848124676.png'
import hunk150xt360_2 from 'figma:asset/0de9d9fedec9102ac33b31867c10ad40ac57a1fe.png'
import hunk150xt360_3 from 'figma:asset/0180b44ba87d71f4b75a5de4fca596aa6f69ac04.png'
import hunk150xt360_4 from 'figma:asset/d0243433b649c7fdf3d5c4cdc563bdc8f6d4a496.png'
import hunk150xt360_5 from 'figma:asset/5cc2caad085953fc83f328994acea01cb587c698.png'

// NUEVAS IMÁGENES 360° HUNK 160R - SET COMPLETO DE 6 IMÁGENES
import hunk160r360_1 from 'figma:asset/8968fca3d8249bebca8a793ebdf3db1aee850fb2.png'
import hunk160r360_2 from 'figma:asset/b441edc4d90365e67575691353443b520b276aa8.png'
import hunk160r360_3 from 'figma:asset/a79eb1651cb28946eafb41a9970e2e42b3612f68.png'
import hunk160r360_4 from 'figma:asset/32917832ed369747214842be94a8a8ff4ff9d0c6.png'
import hunk160r360_5 from 'figma:asset/a764c8fb86133b5831dba87a6102ea994eed9b50.png'
import hunk160r360_6 from 'figma:asset/4e5e9ad585a785a057c3326963148165b58f3f26.png'

// NUEVAS IMÁGENES 360° HUNK 160R 4V - SET COMPLETO DE 6 IMÁGENES
import hunk160r4v360_1 from 'figma:asset/0603651e1bbbe3018cd1e17ee5dbe31847cfaadd.png'
import hunk160r4v360_2 from 'figma:asset/fe30dfcc7e09c5ab9cd476ced2ae6ebca59aca75.png'
import hunk160r4v360_3 from 'figma:asset/cd1d7f284ca15ec30339e1e00cb30be65c037717.png'
import hunk160r4v360_4 from 'figma:asset/b468043d58cb537673b8c115a93fa9a132d42528.png'
import hunk160r4v360_5 from 'figma:asset/d1542d89942dac78d2f550897e15b4c4ad8db0be.png'
import hunk160r4v360_6 from 'figma:asset/6332c755a40a20d56c62adaddb122c45d1afaf30.png'

// NUEVAS IMÁGENES 360° XPULSE 200 4V - SET COMPLETO DE 6 IMÁGENES
import xpulse200_4v360_1 from 'figma:asset/2fa7269e4723a3f518b26d624ddaad2dfa9641db.png'
import xpulse200_4v360_2 from 'figma:asset/b44ad05b2c20b2555d8745e13d71d26994dacf81.png'
import xpulse200_4v360_3 from 'figma:asset/69ed9ff6a67bc2a2c79b3d7a4ac9251e5bc888c7.png'
import xpulse200_4v360_4 from 'figma:asset/bbf98c29636d94418dcac56ce60ae430d34bbac8.png'
import xpulse200_4v360_5 from 'figma:asset/512c1a76b97bb86d483c9d889ea4ca1e1a087880.png'
import xpulse200_4v360_6 from 'figma:asset/f9d81d8076444af3e61dce487a4b7cf61de4dd23.png'

// NUEVAS IMÁGENES 360° XPULSE RALLY - SET COMPLETO DE 6 IMÁGENES
import xpulseRally360_1 from 'figma:asset/bee2b4d24d4fd534e548985d506e3c38c0d55b05.png'
import xpulseRally360_2 from 'figma:asset/6bc0740c56c4b89425d593eae67209811e655b46.png'
import xpulseRally360_3 from 'figma:asset/1f5e8dec50fe301532df5d5f217f37f34c24074c.png'
import xpulseRally360_4 from 'figma:asset/d9b3e55470c232a84ed5bb72f0b23f49ff7144bf.png'
import xpulseRally360_5 from 'figma:asset/30b4003e004c2cf92f8d6b006c761663fd34658e.png'
import xpulseRally360_6 from 'figma:asset/a3356ce9e686a719965ed5b5cc3a7550e44ce108.png'

// NUEVAS IMÁGENES 360° DASH 125 FI - SET COMPLETO DE 6 IMÁGENES
import dash125fi360_1 from 'figma:asset/0256fcca77f9ef0aa0d58363157b17a8eb3c0c3b.png'
import dash125fi360_2 from 'figma:asset/625cc71a58d02c055c323bb5a430c67b356e83ec.png'
import dash125fi360_3 from 'figma:asset/598aec5b9817d661415cac4f4dd108324a3b4da6.png'
import dash125fi360_4 from 'figma:asset/f3f1b327546b3c38c89ccf9e85c85f44ce10ec75.png'
import dash125fi360_5 from 'figma:asset/78ff177391b83c5da322f42074249376dc637d69.png'
import dash125fi360_6 from 'figma:asset/c9fbb1b8da0cb0440cdd6cdf84979a88f8de8222.png'

// NUEVAS IMÁGENES ECO DELUXE VARIANTES DE COLOR
import ecoDeluxeNegroLilaImage from 'figma:asset/b9077c3595fbad17ff28efb411da77df3689b3ba.png'
import ecoDeluxeNegroRojoImage from 'figma:asset/034930f5676d45d12c5a74bf8d3322b43c4e53c5.png'
import ecoDeluxeEdicionEspecialImage from 'figma:asset/db2ce4fa3a2e053277f2685e4511906f6e6f57f3.png'

// NUEVAS IMÁGENES IGNITOR XTECH Y HUNK 125R VARIANTES DE COLOR
import ignitorXtechNegroLimaImage from 'figma:asset/68d6db56f623da8ffcf772e99b67f9a54f69c0b5.png'
import hunk125rNegroImage from 'figma:asset/88cd2ebc076e4491f3806a89e90da113eb3e46a1.png'
import hunk125rAzulImage from 'figma:asset/3d5191ad4ca8f354e4f33d4dbefe1a834039be29.png'

// NUEVAS IMÁGENES XPULSE Y DASH VARIANTES DE COLOR
import xpulse200_4vBlancoImage from 'figma:asset/4c81e65c37b390c52d3e2b2b0a385052b91708c2.png'
import xpulse200Pro4vStaticImage from 'figma:asset/4beefb9204cdb955e34c9e81b37de061fb5a3b6e.png'
import dash125fiNegroLimaImage from 'figma:asset/b2a511cdc3bd0e16e0086615c569facb4aec0b1d.png'

// NUEVAS IMÁGENES HUNK 150 XT Y HUNK 160R VARIANTES DE COLOR
import hunk150xtAzulImage from 'figma:asset/3e1cd9e0f9f8a75ecc01068efd79a4b6b1a5dbf8.png'
import hunk160rRemixGImage from 'figma:asset/8d227d5906927669689d9291b8e464f7e7e0a2a4.png'
import hunk160rRemixZImage from 'figma:asset/cf555fb999da66b23758955ae6963ba3e7d2dd1f.png'

// NUEVAS IMÁGENES HUNK 160R VARIANTES FINALES
import hunk160rRemixBImage from 'figma:asset/e6c2ed53a450b3eb758eaf7dbcda856a3aef7366.png'
import hunk160rNegroImage from 'figma:asset/9a1f930775a19dad6bd62a58c8f93c15cabb5add.png'
import hunk160rAzulImage from 'figma:asset/74b03c64c777870e7e44fe87df51e1eff07031de.png'

// NUEVAS IMÁGENES HUNK 160R Y HUNK 160R 4V VARIANTES FINALES
import hunk160rBlancoImage from 'figma:asset/2a40b4a268e2f8a9a8080e39df3571373349a3f4.png'
import hunk160r4vNegroLimaImage from 'figma:asset/878792106861d1ff71bdaf7fd6ff617f7e1c6ed2.png'
import hunk160r4vGrisLimaImage from 'figma:asset/0f2f3b19e70fc8d9bcbf12f905e58c12e5d9aae4.png'

// ECO 100 360° - VISOR COMPLETO CON 3 IMÁGENES REALES
import eco100_360_1 from 'figma:asset/6ff11067a2846c57971a583594cdfda8b7e7a728.png'
import eco100_360_2 from 'figma:asset/7c1e660ca824e8d2b6a1c40295dccad9e5c2658e.png'
import eco100_360_3 from 'figma:asset/9eb5badf9f1c26a4329566c2aae72018040a081d.png'

// ECO DELUXE CLÁSICA - YA INTEGRADAS
import ecoDeluxeImage1 from 'figma:asset/e5f88204d7112167241b23c1b024069f390d528d.png'
import ecoDeluxeImage2 from 'figma:asset/1ffb77cfd0a6947c98612741def52505db89853e.png'
import ecoDeluxeImage3 from 'figma:asset/f8767d8d21fb7377ed4161220bb5cf725ad7c7ba.png'
import ecoDeluxeImage4 from 'figma:asset/8c14809221b7ec66f368defbb8433794dd5c03f2.png'
import ecoDeluxeImage5 from 'figma:asset/3372dd464672b0da9d4d7ccbfafc7214e75f0240.png'
import ecoDeluxeImage6 from 'figma:asset/fd485724076f9d0155712be689b01336af5ff7d1.png'

// ECO DELUXE 360° - VISOR COMPLETO
import ecoDeluxe360_1 from 'figma:asset/77d523f9223dc9b60ea4b0e16da5e68a101c583a.png'
import ecoDeluxe360_2 from 'figma:asset/a9f618bdb2c0c3b25c35c18326b292c0919a21c6.png'
import ecoDeluxe360_3 from 'figma:asset/eccea600b2c86d6be19b122050731ef7fca660f5.png'
import ecoDeluxe360_4 from 'figma:asset/030593acc7320f6eb0b4a0f2c98df15969295107.png'
import ecoDeluxe360_5 from 'figma:asset/27c3b2c04b12f32a6ebf7c391fba119e9326a55d.png'
import ecoDeluxe360_6 from 'figma:asset/83bb486a85ad897b7975ede8035faed2e0fccfc9.png'

// IMÁGENES CORRECTAS DE PORTADA DEL CATÁLOGO (ModelsSection.tsx)
import image_10c02bdfcde255afee1a663e4afea5795102349a from 'figma:asset/10c02bdfcde255afee1a663e4afea5795102349a.png' // IGNITOR 5S
import image_071dcb4f0c09fe296cfd915785c719e557e5f64f from 'figma:asset/071dcb4f0c09fe296cfd915785c719e557e5f64f.png' // HUNK 150 XT
import image_8af877a0c3d4962f587649bbe342e4e0774cc297 from 'figma:asset/8af877a0c3d4962f587649bbe342e4e0774cc297.png' // HUNK 160R
import image_70b34074a2fc20866b76fa4644d6646a65df0788 from 'figma:asset/70b34074a2fc20866b76fa4644d6646a65df0788.png' // HUNK 160R 4V
import image_033049ed4ef5e540f717c8e6d3f03235f039ec9e from 'figma:asset/033049ed4ef5e540f717c8e6d3f03235f039ec9e.png' // XPULSE 200 4V
import image_a2654db04797f7d0e8db73952b8c46f1f8210f7f from 'figma:asset/a2654db04797f7d0e8db73952b8c46f1f8210f7f.png' // XPULSE RALLY
import image_dad73cfdab81c19959e71defd1f58b8fb9cf5a62 from 'figma:asset/dad73cfdab81c19959e71defd1f58b8fb9cf5a62.png' // DASH 125 FI
import image_f20edd2db196816920d67d9426210dfc46c44154 from 'figma:asset/f20edd2db196816920d67d9426210dfc46c44154.png' // HUNK 125R

interface ModelPageProps {
  model: {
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
  onBack?: () => void
  onNavigateToSection?: (section: string) => void
  onNavigateToPromociones?: () => void
  onNavigateToCotizacion?: () => void
}

interface ColorOption {
  id: string
  name: string
  colorCode: string
  image: string
  gradient?: string
  has360?: boolean
}

export function ModelPage({ model, onBack, onNavigateToSection, onNavigateToPromociones, onNavigateToCotizacion }: ModelPageProps) {
  const [selectedColor, setSelectedColor] = useState('')
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [expandedDetail, setExpandedDetail] = useState<string | null>(null)

  // Función para obtener descripción extendida según el modelo (ampliada para 3 líneas)
  const getExtendedDescription = (modelName: string) => {
    const normalizedName = modelName.toUpperCase()
    
    const descriptions: Record<string, string> = {
      'ECO 100': 'La motocicleta perfecta para el trabajo diario con máxima eficiencia y economía excepcional. Su motor confiable y robusto la convierte en la compañera ideal para transportistas, comerciantes y emprendedores que buscan rendimiento constante. Diseñada específicamente para ofrecer el mejor consumo de combustible del mercado sin comprometer la durabilidad ni la potencia necesaria para el trabajo pesado.',
      'ECO T': 'La solución ideal para el transporte urbano y comercial más exigente del país. Combina potencia superior, economía inteligente y resistencia extraordinaria para enfrentar las demandas más duras del trabajo diario en cualquier terreno. Su diseño ergonómico funcional y asiento cómodo garantizan bienestar total en trayectos largos, mientras su motor eficiente mantiene los costos operativos al mínimo.',
      'ECO DELUXE CLÁSICA': 'Elegancia atemporal y funcionalidad superior en perfecta armonía para el conductor exigente. Esta motocicleta combina un diseño clásico refinado con la tecnología moderna Hero más avanzada del mercado. Ideal para usuarios que buscan estilo distintivo, confort premium y eficiencia sobresaliente en todos sus desplazamientos urbanos y interurbanos.',
      'ECO DELUXE': 'La evolución definitiva del diseño clásico con tecnología de vanguardia y características premium. Ofrece una experiencia de conducción superior con elementos exclusivos que la distinguen de toda la competencia. Perfecta para conductores exigentes que valoran la calidad excepcional, el rendimiento sobresaliente y los detalles únicos que marcan la diferencia.',
      'SPLENDOR XPRO': 'Deportividad pura y eficiencia inteligente en un diseño moderno y dinámico extraordinario. Su estética agresiva vanguardista y performance optimizado la convierten en la elección perfecta para jóvenes urbanos activos. Equipada con tecnología de última generación para una experiencia de conducción emocionante, segura y económica en cada kilómetro recorrido.',
      'IGNITOR 5S': 'Potencia explosiva y estilo deportivo radical para verdaderos aventureros urbanos sin límites. Su motor de alto rendimiento y diseño aerodinámico agresivo ofrecen una experiencia única de conducción. Equipada con tecnología moderna avanzada para máximo control, seguridad total y performance excepcional en cada trayecto, ciudad o carretera.',
      'IGNITOR XTECH': 'Tecnología de punta revolucionaria en un paquete deportivo eficiente y poderoso sin igual. Combina innovación cutting-edge, rendimiento superior y diseño vanguardista para satisfacer las necesidades del motociclista moderno más exigente. Ideal para quienes buscan la perfecta fusión entre tecnología inteligente y deportividad pura en una sola máquina excepcional.',
      'HUNK 125R': 'Robustez legendaria y confiabilidad absoluta en formato deportivo compacto y ágil. Diseñada para ofrecer potencia constante ininterrumpida y durabilidad excepcional en cualquier condición. Su estética muscular imponente y performance sólido la hacen perfecta para uso diario intensivo con un toque deportivo distintivo que no pasa desapercibido.',
      'HUNK 150 XT': 'La perfecta combinación de potencia superior y versatilidad todo terreno sin compromisos. Su motor robusto de gran cilindraje y diseño resistente están preparados para cualquier desafío urbano o rural extremo. Ideal para aventureros intrépidos que no conocen límites en sus recorridos diarios y buscan una motocicleta capaz de todo.',
      'HUNK 160R': 'Máxima expresión de potencia brutal y deportividad radical en la prestigiosa gama Hunk. Su motor de alto cilindraje y diseño agresivo imponente ofrecen una experiencia de conducción excepcional e inolvidable. Perfecta para motociclistas apasionados que demandan performance sin compromisos y buscan emociones fuertes en cada acelerada.',
      'HUNK 160R 4V': 'Tecnología revolucionaria de 4 válvulas para máximo rendimiento y eficiencia extraordinaria sin igual. La evolución más avanzada de la legendaria familia Hunk, combinando potencia superior con economía inteligente de combustible. Diseñada exclusivamente para conductores exigentes que buscan lo mejor en performance, tecnología y eficiencia en una sola motocicleta.',
      'XPULSE 200 4V': 'Aventura sin límites con tecnología 4V de vanguardia y construcción todo terreno excepcional. Diseñada para conquistar cualquier terreno con su robusta construcción militar y motor de alto rendimiento indestructible. La compañera perfecta para exploradores urbanos audaces y aventureros de fin de semana que buscan emociones extremas.',
      'XPULSE 200 PRO 4V': 'La versión más avanzada y sofisticada para aventureros profesionales sin igual en el mercado. Equipada con características premium exclusivas y tecnología de competición de nivel mundial. Su construcción superior y componentes de alta gama la convierten en la elección definitiva de los más exigentes aventureros que no aceptan límites.',
      'XPULSE RALLY': 'Inspirada en la competición más extrema, diseñada para la aventura sin límites absolutos. Su configuración deportiva especializada y componentes de competición ofrecen una experiencia única de conducción. Perfecta para quienes buscan emociones fuertes intensas tanto en ciudad como en los terrenos off-road más desafiantes del país.',
      'DASH 125 FI': 'Modernidad absoluta y tecnología de inyección avanzada para máxima eficiencia urbana inteligente. Su diseño contemporáneo vanguardista y motor de última generación garantizan un rendimiento superior incomparable. Ideal para conductores modernos que valoran la tecnología de punta, el estilo urbano refinado y la eficiencia máxima en cada kilómetro.'
    }
    
    return descriptions[normalizedName] || 'Motocicleta de alta calidad con tecnología Hero avanzada, diseñada para ofrecer la mejor experiencia de conducción posible. Combina eficiencia inteligente, confiabilidad legendaria y diseño moderno vanguardista para satisfacer las necesidades del motociclista contemporáneo más exigente. Una inversión inteligente para quienes buscan calidad, rendimiento y durabilidad excepcional.'
  }

  // Configuración de modelos - manteniendo todas las imágenes originales existentes
  const getModelConfig = (modelName: string) => {
    const normalizedName = modelName.toUpperCase().replace(/\s+/g, ' ')
    
    const modelConfigs: Record<string, {
      has360: boolean
      images360?: string[]
      colors: ColorOption[]
      coverImage: string
    }> = {
      
      // ECO 100: 360° COMPLETO CON 6 IMÁGENES
      'ECO 100': {
        has360: true,
        coverImage: eco100_360_2,
        images360: [
          eco100_360_1, eco100_360_2, eco100_360_3,
          newImage1, newImage2, newImage3
        ],
        colors: [
          {
            id: 'rojo-negro-360',
            name: 'Rojo/Negro',
            colorCode: '#d80027',
            gradient: 'linear-gradient(45deg, #d80027 50%, #1a1a1a 50%)',
            image: eco100_360_2,
            has360: true
          },
          {
            id: 'retro',
            name: 'Retro',
            colorCode: '#8B4513',
            image: eco100RetroImage,
            has360: false
          }
        ]
      },
      
      // ECO T: IMAGEN ESTÁTICA ÚNICAMENTE
      'ECO T': {
        has360: false,
        coverImage: ecoTStaticImage,
        colors: [
          {
            id: 'negro-azul',
            name: 'Negro/Azul',
            colorCode: '#1e40af',
            gradient: 'linear-gradient(45deg, #000000 50%, #1e40af 50%)',
            image: ecoTStaticImage,
            has360: false
          }
        ]
      },
      
      // ECO DELUXE CLÁSICA: YA COMPLETADO CON 6 IMÁGENES
      'ECO DELUXE CLÁSICA': {
        has360: true,
        coverImage: ecoDeluxeImage1,
        images360: [
          ecoDeluxeImage1, ecoDeluxeImage2, ecoDeluxeImage3, 
          ecoDeluxeImage4, ecoDeluxeImage5, ecoDeluxeImage6
        ],
        colors: [
          {
            id: 'negro-gris-360',
            name: 'Negro/Gris',
            colorCode: '#4B5563',
            gradient: 'linear-gradient(45deg, #000000 50%, #4B5563 50%)',
            image: ecoDeluxeImage1,
            has360: true
          },
          {
            id: 'negro-purpura',
            name: 'Negro/Púrpura',
            colorCode: '#7C3AED',
            gradient: 'linear-gradient(45deg, #000000 50%, #7C3AED 50%)',
            image: ecoDeluxeClassicaPurpleImage,
            has360: false
          }
        ]
      },
      
      // ECO DELUXE: 360° COMPLETO CON 6 IMÁGENES REALES
      'ECO DELUXE': {
        has360: true,
        coverImage: ecoDeluxe360_1,
        images360: [
          ecoDeluxe360_1, ecoDeluxe360_2, ecoDeluxe360_3,
          ecoDeluxe360_4, ecoDeluxe360_5, ecoDeluxe360_6
        ],
        colors: [
          {
            id: 'negro-360',
            name: 'Negro',
            colorCode: '#000000',
            image: ecoDeluxe360_1,
            has360: true
          },
          {
            id: 'negro-lila',
            name: 'Negro/Lila',
            colorCode: '#A855F7',
            gradient: 'linear-gradient(45deg, #000000 50%, #A855F7 50%)',
            image: ecoDeluxeNegroLilaImage,
            has360: false
          },
          {
            id: 'negro-rojo',
            name: 'Negro/Rojo',
            colorCode: '#d80027',
            gradient: 'linear-gradient(45deg, #000000 50%, #d80027 50%)',
            image: ecoDeluxeNegroRojoImage,
            has360: false
          },
          {
            id: 'edicion-especial',
            name: 'Edición Especial',
            colorCode: '#F59E0B',
            image: ecoDeluxeEdicionEspecialImage,
            has360: false
          }
        ]
      },
      
      // SPLENDOR XPRO: IMAGEN ESTÁTICA ÚNICAMENTE
      'SPLENDOR XPRO': {
        has360: false,
        coverImage: splendorXproStaticImage,
        colors: [
          {
            id: 'gris-rojo',
            name: 'Gris/Rojo',
            colorCode: '#d80027',
            gradient: 'linear-gradient(45deg, #6B7280 50%, #d80027 50%)',
            image: splendorXproStaticImage,
            has360: false
          },
          {
            id: 'gris-azul',
            name: 'Gris/Azul',
            colorCode: '#1e40af',
            gradient: 'linear-gradient(45deg, #6B7280 50%, #1e40af 50%)',
            image: splendorXproGrisAzulImage,
            has360: false
          },
          {
            id: 'gris-amarillo',
            name: 'Gris/Amarillo',
            colorCode: '#F59E0B',
            gradient: 'linear-gradient(45deg, #6B7280 50%, #F59E0B 50%)',
            image: splendorXproGrisAmarilloImage,
            has360: false
          }
        ]
      },
      
      // IGNITOR 5S: CON VISOR 360° COMPLETO - SET DE 6 IMÁGENES REALES
      'IGNITOR 5S': {
        has360: true,
        coverImage: image_10c02bdfcde255afee1a663e4afea5795102349a, // IMAGEN CORRECTA DEL CATÁLOGO
        images360: [
          ignitor5s360_1, ignitor5s360_2, ignitor5s360_3, // PRIMERAS 3 IMÁGENES 360°
          ignitor5s360_4, ignitor5s360_5, ignitor5s360_6  // SET COMPLETO DE 6 IMÁGENES 360°
        ],
        colors: [
          {
            id: 'negro-360',
            name: 'Negro',
            colorCode: '#000000',
            image: ignitor5s360_1, // USAR PRIMERA IMAGEN 360° COMO REFERENCIA
            has360: true
          },
          {
            id: 'azul',
            name: 'Azul',
            colorCode: '#1e40af',
            image: ignitor5sBlueImage,
            has360: false
          }
        ]
      },
      
      // IGNITOR XTECH: IMAGEN ESTÁTICA ÚNICAMENTE
      'IGNITOR XTECH': {
        has360: false,
        coverImage: ignitorXtechStaticImage,
        colors: [
          {
            id: 'negro',
            name: 'Negro',
            colorCode: '#000000',
            image: ignitorXtechStaticImage,
            has360: false
          },
          {
            id: 'negro-lima',
            name: 'Negro/Lima',
            colorCode: '#84CC16',
            gradient: 'linear-gradient(45deg, #000000 50%, #84CC16 50%)',
            image: ignitorXtechNegroLimaImage,
            has360: false
          }
        ]
      },
      
      // HUNK 125R: CON VISOR 360° COMPLETO - SET DE 6 IMÁGENES REALES
      'HUNK 125R': {
        has360: true,
        coverImage: image_f20edd2db196816920d67d9426210dfc46c44154, // IMAGEN CORRECTA DEL CATÁLOGO
        images360: [
          hunk125r360_1, hunk125r360_2, hunk125r360_3, // PRIMERAS 3 IMÁGENES 360°
          hunk125r360_4, hunk125r360_5, hunk125r360_6  // SET COMPLETO DE 6 IMÁGENES 360°
        ],
        colors: [
          {
            id: 'rojo-360',
            name: 'Rojo',
            colorCode: '#d80027',
            image: hunk125r360_1, // USAR PRIMERA IMAGEN 360° COMO REFERENCIA
            has360: true
          },
          {
            id: 'negro',
            name: 'Negro',
            colorCode: '#000000',
            image: hunk125rNegroImage,
            has360: false
          },
          {
            id: 'azul',
            name: 'Azul',
            colorCode: '#1e40af',
            image: hunk125rAzulImage,
            has360: false
          }
        ]
      },
      
      // HUNK 150 XT: CON VISOR 360° COMPLETO - SET DE 5 IMÁGENES REALES
      'HUNK 150 XT': {
        has360: true,
        coverImage: image_071dcb4f0c09fe296cfd915785c719e557e5f64f, // IMAGEN CORRECTA DEL CATÁLOGO
        images360: [
          hunk150xt360_1, hunk150xt360_2, hunk150xt360_3, // PRIMERAS 3 IMÁGENES 360°
          hunk150xt360_4, hunk150xt360_5 // SET COMPLETO DE 5 IMÁGENES 360°
        ],
        colors: [
          {
            id: 'negro-360',
            name: 'Negro',
            colorCode: '#000000',
            image: hunk150xt360_1, // USAR PRIMERA IMAGEN 360° COMO REFERENCIA
            has360: true
          },
          {
            id: 'azul',
            name: 'Azul',
            colorCode: '#1e40af',
            image: hunk150xtAzulImage,
            has360: false
          }
        ]
      },
      
      // HUNK 160R: CON VISOR 360° COMPLETO - SET DE 6 IMÁGENES REALES
      'HUNK 160R': {
        has360: true,
        coverImage: image_8af877a0c3d4962f587649bbe342e4e0774cc297, // IMAGEN CORRECTA DEL CATÁLOGO
        images360: [
          hunk160r360_1, hunk160r360_2, hunk160r360_3, // PRIMERAS 3 IMÁGENES 360°
          hunk160r360_4, hunk160r360_5, hunk160r360_6  // SET COMPLETO DE 6 IMÁGENES 360°
        ],
        colors: [
          {
            id: 'negro-rojo-360',
            name: 'Negro/Rojo',
            colorCode: '#d80027',
            gradient: 'linear-gradient(45deg, #000000 50%, #d80027 50%)',
            image: hunk160r360_1, // USAR PRIMERA IMAGEN 360° COMO REFERENCIA
            has360: true
          },
          {
            id: 'remix-g',
            name: 'Remix G',
            colorCode: '#F59E0B',
            gradient: 'linear-gradient(45deg, #ffffff 50%, #F59E0B 50%)',
            image: hunk160rRemixGImage,
            has360: false
          },
          {
            id: 'remix-z',
            name: 'Remix Z',
            colorCode: '#F59E0B',
            gradient: 'linear-gradient(45deg, #1e40af 50%, #F59E0B 50%)',
            image: hunk160rRemixZImage,
            has360: false
          },
          {
            id: 'remix-b',
            name: 'Remix B',
            colorCode: '#1e40af',
            gradient: 'linear-gradient(45deg, #000000 50%, #1e40af 50%)',
            image: hunk160rRemixBImage,
            has360: false
          },
          {
            id: 'negro',
            name: 'Negro',
            colorCode: '#000000',
            image: hunk160rNegroImage,
            has360: false
          },
          {
            id: 'blanco',
            name: 'Blanco',
            colorCode: '#ffffff',
            image: hunk160rBlancoImage,
            has360: false
          },
          {
            id: 'azul',
            name: 'Azul',
            colorCode: '#1e40af',
            image: hunk160rAzulImage,
            has360: false
          }
        ]
      },
      
      // HUNK 160R 4V: CON VISOR 360° COMPLETO - SET DE 6 IMÁGENES REALES
      'HUNK 160R 4V': {
        has360: true,
        coverImage: image_70b34074a2fc20866b76fa4644d6646a65df0788, // IMAGEN CORRECTA DEL CATÁLOGO
        images360: [
          hunk160r4v360_1, hunk160r4v360_2, hunk160r4v360_3, // PRIMERAS 3 IMÁGENES 360°
          hunk160r4v360_4, hunk160r4v360_5, hunk160r4v360_6  // SET COMPLETO DE 6 IMÁGENES 360°
        ],
        colors: [
          {
            id: 'negro-rojo-360',
            name: 'Negro/Rojo',
            colorCode: '#d80027',
            gradient: 'linear-gradient(45deg, #000000 50%, #d80027 50%)',
            image: hunk160r4v360_1, // USAR PRIMERA IMAGEN 360° COMO REFERENCIA
            has360: true
          },
          {
            id: 'negro-lima',
            name: 'Negro/Lima',
            colorCode: '#84CC16',
            gradient: 'linear-gradient(45deg, #000000 50%, #84CC16 50%)',
            image: hunk160r4vNegroLimaImage,
            has360: false
          },
          {
            id: 'gris-lima',
            name: 'Gris/Lima',
            colorCode: '#84CC16',
            gradient: 'linear-gradient(45deg, #6B7280 50%, #84CC16 50%)',
            image: hunk160r4vGrisLimaImage,
            has360: false
          }
        ]
      },
      
      // XPULSE 200 4V: CON VISOR 360° COMPLETO - SET DE 6 IMÁGENES REALES
      'XPULSE 200 4V': {
        has360: true,
        coverImage: image_033049ed4ef5e540f717c8e6d3f03235f039ec9e, // IMAGEN CORRECTA DEL CATÁLOGO
        images360: [
          xpulse200_4v360_1, xpulse200_4v360_2, xpulse200_4v360_3, // PRIMERAS 3 IMÁGENES 360°
          xpulse200_4v360_4, xpulse200_4v360_5, xpulse200_4v360_6  // SET COMPLETO DE 6 IMÁGENES 360°
        ],
        colors: [
          {
            id: 'negro-360',
            name: 'Negro',
            colorCode: '#000000',
            image: xpulse200_4v360_1, // USAR PRIMERA IMAGEN 360° COMO REFERENCIA
            has360: true
          },
          {
            id: 'blanco',
            name: 'Blanco',
            colorCode: '#ffffff',
            image: xpulse200_4vBlancoImage,
            has360: false
          }
        ]
      },
      
      // XPULSE 200 PRO 4V: IMAGEN ESTÁTICA
      'XPULSE 200 PRO 4V': {
        has360: false,
        coverImage: xpulse200Pro4vStaticImage,
        colors: [
          {
            id: 'negro',
            name: 'Negro',
            colorCode: '#000000',
            image: xpulse200Pro4vStaticImage,
            has360: false
          }
        ]
      },
      
      // XPULSE RALLY: CON VISOR 360° COMPLETO - SET DE 6 IMÁGENES REALES
      'XPULSE RALLY': {
        has360: true,
        coverImage: image_a2654db04797f7d0e8db73952b8c46f1f8210f7f, // IMAGEN CORRECTA DEL CATÁLOGO
        images360: [
          xpulseRally360_1, xpulseRally360_2, xpulseRally360_3, // PRIMERAS 3 IMÁGENES 360°
          xpulseRally360_4, xpulseRally360_5, xpulseRally360_6  // SET COMPLETO DE 6 IMÁGENES 360°
        ],
        colors: [
          {
            id: 'blanco-360',
            name: 'Blanco',
            colorCode: '#ffffff',
            image: xpulseRally360_1, // USAR PRIMERA IMAGEN 360° COMO REFERENCIA
            has360: true
          }
        ]
      },
      
      // DASH 125 FI: CON VISOR 360° COMPLETO - SET DE 6 IMÁGENES REALES
      'DASH 125 FI': {
        has360: true,
        coverImage: image_dad73cfdab81c19959e71defd1f58b8fb9cf5a62, // IMAGEN CORRECTA DEL CATÁLOGO
        images360: [
          dash125fi360_1, dash125fi360_2, dash125fi360_3, // PRIMERAS 3 IMÁGENES 360°
          dash125fi360_4, dash125fi360_5, dash125fi360_6  // SET COMPLETO DE 6 IMÁGENES 360°
        ],
        colors: [
          {
            id: 'negro-rojo-360',
            name: 'Negro/Rojo',
            colorCode: '#d80027',
            gradient: 'linear-gradient(45deg, #000000 50%, #d80027 50%)',
            image: dash125fi360_1, // USAR PRIMERA IMAGEN 360° COMO REFERENCIA
            has360: true
          },
          {
            id: 'negro-lima',
            name: 'Negro/Lima',
            colorCode: '#84CC16',
            gradient: 'linear-gradient(45deg, #000000 50%, #84CC16 50%)',
            image: dash125fiNegroLimaImage,
            has360: false
          }
        ]
      }
    }

    // Configuración por defecto
    const defaultConfig = {
      has360: true,
      coverImage: newImage1,
      images360: [newImage1, exampleImage1, newImage2, exampleImage2, newImage3, exampleImage3],
      colors: [
        {
          id: 'negro-rojo-360',
          name: 'Negro/Rojo',
          colorCode: '#d80027',
          gradient: 'linear-gradient(45deg, #000000 50%, #d80027 50%)',
          image: newImage1,
          has360: true
        }
      ]
    }

    return modelConfigs[normalizedName] || defaultConfig
  }

  const modelConfig = getModelConfig(model.name)
  const availableColors = modelConfig.colors
  const currentColor = availableColors.find(color => color.id === selectedColor) || availableColors[0]

  // Inicializar el color seleccionado
  useEffect(() => {
    if (!selectedColor && availableColors.length > 0) {
      setSelectedColor(availableColors[0].id)
    }
  }, [selectedColor, availableColors])

  // Determinar qué imagen mostrar
  const getDisplayImage = () => {
    if (currentColor?.has360 && modelConfig.images360) {
      return modelConfig.images360[currentImageIndex]
    }
    return currentColor?.image || newImage1
  }

  // Handler para el slider 360°
  const handleSliderChange = (value: number[]) => {
    if (currentColor?.has360 && modelConfig.images360) {
      const maxIndex = modelConfig.images360.length - 1
      const newIndex = Math.floor((value[0] / 100) * maxIndex)
      setCurrentImageIndex(newIndex)
    }
  }

  // Comportamiento de expansión de bloques (Acordeón) - Solo un bloque expandido a la vez
  const handleSpecClick = (specId: string) => {
    setExpandedDetail(expandedDetail === specId ? null : specId)
  }

  // Características destacadas - 4 categorías según especificaciones del brief
  const mainSpecs = [
    {
      id: 'cilindrada',
      name: 'Cilindraje',
      icon: Wrench,
      details: [
        { label: 'Torque', value: '12.5 Nm @ 7500 rpm' },
        { label: 'Desplazamiento', value: model.specifications.cilindrada },
        { label: 'Relación de compresión', value: '9.5:1' },
        { label: 'Alimentación', value: 'Carburador' }
      ]
    },
    {
      id: 'potencia',
      name: 'Potencia',
      icon: Zap,
      details: [
        { label: 'Potencia', value: model.specifications.potencia },
        { label: 'Transmisión', value: model.specifications.transmision },
        { label: 'Desactivación', value: 'Manual' },
        { label: 'Altura del asiento', value: '780 mm' },
        { label: 'Suspensión delantera', value: 'Horquilla telescópica' }
      ]
    },
    {
      id: 'peso',
      name: 'Peso',
      icon: Scale,
      details: [
        { label: 'Peso', value: model.specifications.peso },
        { label: 'Suspensión trasera', value: 'Monoshock' },
        { label: 'Capacidad del tanque', value: model.specifications.tanque }
      ]
    },
    {
      id: 'torque',
      name: 'Torque',
      icon: Activity,
      details: [
        { label: 'Torque', value: '12.5 Nm @ 7500 rpm' },
        { label: 'Llanta delantera', value: '2.75 x 18"' },
        { label: 'Llanta trasera', value: '3.00 x 17"' },
        { label: 'Distancia al suelo', value: '165 mm' },
        { label: 'Distancia entre ejes', value: '1285 mm' }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header 
        onNavigateToPromociones={onNavigateToPromociones}
        onNavigateToCotizacion={onNavigateToCotizacion}
        onNavigateToSection={onNavigateToSection}
        onNavigateToHome={onBack}
        currentView="model-detail"
      />

      {/* Banner del modelo - Formato horizontal más ancho para que la moto se vea más grande y completa */}
      <div className="relative w-full h-80 md:h-[460px] lg:h-[520px] overflow-hidden">
        {/* Imagen de portada del modelo correspondiente */}
        <ImageWithFallback
          src={modelConfig.coverImage}
          alt={`${model.name} portada`}
          className="w-full h-full object-cover object-center"
          style={{ imageRendering: 'crisp-edges' }}
        />
        
        {/* Degradado sutil en parte superior e inferior con opacidad ligera */}
        <div 
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, 
              rgba(0,0,0,0.4) 0%, 
              rgba(0,0,0,0.1) 30%, 
              rgba(0,0,0,0.1) 70%, 
              rgba(0,0,0,0.4) 100%)`
          }}
        ></div>
        
        {/* Solo el nombre del modelo encima de la imagen - sin bloques adicionales */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white text-center" 
              style={{ 
                fontFamily: 'Poppins', 
                fontWeight: 'bold',
                textShadow: '3px 3px 6px rgba(0,0,0,0.8)',
                letterSpacing: '0.02em'
              }}>
            {model.name}
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">
        {/* Estructura principal: Izquierda: vista 360°. Derecha: información */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
          
          {/* Izquierda: vista 360° y selector de colores */}
          <div className="space-y-8">
            {/* El 360° como imagen principal con formato sin recortar, imagen sin pérdida de nitidez */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="relative bg-white overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <ImageWithFallback
                  src={getDisplayImage()}
                  alt={`${model.name} - ${currentColor?.name}`}
                  className="w-full h-full object-contain"
                  style={{ imageRendering: 'crisp-edges' }}
                />
              </div>

              {/* Si el modelo tiene 360°, usar sus imágenes originales */}
              {currentColor?.has360 && modelConfig.images360 && (
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-600 font-medium">Vista 360°</span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {currentImageIndex + 1} / {modelConfig.images360.length}
                    </span>
                  </div>
                  <Slider
                    value={[Math.round((currentImageIndex / (modelConfig.images360.length - 1)) * 100)]}
                    onValueChange={handleSliderChange}
                    max={100}
                    step={Math.round(100 / (modelConfig.images360.length - 1))}
                    className="slider-360"
                  />
                  <p className="text-xs text-center text-gray-500 mt-3">
                    Desliza para explorar todos los ángulos
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Derecha: Información del modelo */}
          <div className="space-y-8">
            {/* Nombre del modelo (sin "Hero") */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6" style={{ fontFamily: 'Poppins', fontWeight: 'bold' }}>
                {model.name}
              </h2>
              {/* Descripción del modelo - Debajo del título, ampliada para 3 líneas, mantener ubicación actual */}
              <p className="text-lg text-gray-700 leading-relaxed" style={{ 
                lineHeight: '1.6', 
                textAlign: 'justify',
                fontSize: '17px'
              }}>
                {getExtendedDescription(model.name)}
              </p>
            </div>

            {/* Precio (en texto más pequeño que antes, sin perder legibilidad) */}
            <div className="bg-gray-50 rounded-xl p-6 text-left border-l-4 border-brand-red">
              <p className="text-sm text-gray-600 mb-2">Precio desde</p>
              <p className="text-2xl md:text-3xl font-bold text-brand-red mb-3" style={{ fontFamily: 'Poppins', fontWeight: 'bold' }}>
                {model.price}
              </p>
              <p className="text-xs text-gray-500">*Precio sujeto a cambios sin previo aviso</p>
            </div>

            {/* Botón "Solicitar Cotización": más corto (no tan alargado), más llamativo que el precio */}
            <div className="pt-4">
              <Button
                onClick={() => onNavigateToCotizacion && onNavigateToCotizacion()}
                className="bg-brand-red hover:bg-red-700 text-white px-12 py-6 rounded-xl transition-all duration-300 text-xl font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 hover:bg-red-600"
                style={{ 
                  fontSize: '20px', 
                  fontFamily: 'Poppins', 
                  fontWeight: 'bold',
                  boxShadow: '0 8px 32px rgba(216, 0, 39, 0.4)'
                }}
              >
                <MessageCircle size={24} className="mr-3" />
                Solicitar Cotización
              </Button>
            </div>
          </div>
        </div>

        {/* Colores disponibles - Centrar con la página completa, no con la moto */}
        {availableColors.length > 1 && (
          <div className="mb-20">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-brand-black" style={{ fontFamily: 'Poppins', fontWeight: 'bold' }}>
                Colores disponibles
              </h3>
            </div>
            {/* Centrados con toda la página */}
            <div className="flex flex-wrap justify-center gap-8 max-w-5xl mx-auto">
              {availableColors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => setSelectedColor(color.id)}
                  className={`group relative transition-all duration-300 transform hover:scale-110 ${
                    selectedColor === color.id
                      ? 'scale-110'
                      : 'hover:scale-105'
                  }`}
                >
                  {/* Círculo activo: borde resaltado - ALINEACIÓN CORREGIDA */}
                  <div className="flex flex-col items-center">
                    <div 
                      className={`w-16 h-16 rounded-full border-4 transition-all duration-300 shadow-lg ${
                        selectedColor === color.id
                          ? 'border-brand-red border-4 shadow-xl'
                          : 'border-gray-300 hover:border-gray-400 hover:shadow-xl'
                      }`}
                      style={{
                        background: color.gradient || color.colorCode
                      }}
                    ></div>
                    {/* Cambio dinámico de la imagen según color seleccionado */}
                    {color.has360 && (
                      <div className="absolute -top-1 -right-1 bg-brand-red text-white text-xs px-1.5 py-0.5 rounded-full font-medium">
                        360°
                      </div>
                    )}
                    {/* Nombre del color - ALINEADO CORRECTAMENTE CON EL CÍRCULO */}
                    <p className="text-sm text-center mt-3 text-gray-700 font-medium">
                      {color.name}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Características destacadas - Acordeón mejorado con espaciado correcto */}
        <div className="mb-32">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-16 text-center" style={{ fontFamily: 'Poppins', fontWeight: 'bold', textTransform: 'uppercase' }}>
            Características destacadas
          </h2>
          
          {/* Grid de características con espaciado mejorado */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {mainSpecs.map((spec) => {
              const IconComponent = spec.icon
              const isExpanded = expandedDetail === spec.id
              
              return (
                <div key={spec.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                  {/* Header del cuadro con espaciado mejorado */}
                  <button
                    onClick={() => handleSpecClick(spec.id)}
                    className="w-full bg-gray-50 hover:bg-gray-100 transition-colors duration-200 text-center"
                    style={{ 
                      paddingTop: '2rem',    // Títulos: margen top mayor
                      paddingBottom: '2rem', // Botón inferior: margen bottom 
                      paddingLeft: '1.5rem',
                      paddingRight: '1.5rem'
                    }}
                  >
                    <IconComponent size={48} className="text-brand-red mx-auto mb-4" />
                    <span className="text-lg font-bold text-brand-black block" style={{ fontFamily: 'Poppins', fontWeight: 'bold' }}>
                      {spec.name}
                    </span>
                  </button>
                  
                  {/* Contenido expandible - solo se muestra uno a la vez (acordeón) */}
                  {isExpanded && (
                    <div className="bg-white border-t border-gray-200" style={{ padding: '2rem 1.5rem' }}>
                      <div className="space-y-4">
                        {spec.details.map((detail, index) => (
                          <div key={index} className="flex justify-between items-center py-2">
                            <span className="text-sm text-gray-600 font-medium">{detail.label}:</span>
                            <span className="text-sm text-brand-black font-bold">{detail.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Módulo "¿Te interesa esta moto?" - Aumentar tamaño, alinear texto centrado, botones más grandes */}
        <div className="flex flex-col sm:flex-row gap-20 justify-center items-center">
          
          {/* Bloque 1: Solicitar cotización - Tamaño aumentado ligeramente, texto centrado correctamente */}
          <div className="bg-brand-red rounded-2xl text-center text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2" 
               style={{ width: '360px', height: '360px' }}>
            <div className="h-full flex flex-col justify-center items-center" style={{ padding: '3rem' }}>
              {/* Título centrado vertical y horizontalmente con espacio equilibrado */}
              <div className="flex-1 flex flex-col justify-center items-center text-center space-y-6">
                <h3 className="text-2xl font-bold leading-tight" style={{ 
                  fontFamily: 'Poppins', 
                  fontWeight: 'bold',
                  lineHeight: '1.3'
                }}>
                  ¿Te interesa esta moto?
                </h3>
                {/* Texto centrado vertical y horizontalmente sin espacios irregulares */}
                <p className="text-base opacity-90 leading-relaxed text-center" style={{ 
                  lineHeight: '1.5', 
                  textAlign: 'center',
                  fontSize: '16px',
                  maxWidth: '280px',
                  margin: '0 auto'
                }}>
                  Solicita tu cotización personalizada y conoce las mejores opciones de financiamiento disponibles para tu nueva Hero
                </p>
              </div>
              {/* Botón más grande con suficiente espacio arriba y abajo - no pegado a la parte inferior */}
              <div style={{ marginTop: '2rem', marginBottom: '1rem' }}>
                <Button
                  onClick={() => onNavigateToCotizacion && onNavigateToCotizacion()}
                  className="bg-white text-brand-red hover:bg-gray-100 hover:text-red-700 rounded-lg transition-all duration-300 font-bold w-full transform hover:scale-105"
                  style={{ 
                    fontSize: '16px', 
                    fontFamily: 'Poppins', 
                    fontWeight: 'bold',
                    padding: '16px 32px',
                    minHeight: '56px',
                    width: '100%'
                  }}
                >
                  Solicitar Cotización
                </Button>
              </div>
            </div>
          </div>

          {/* Bloque 2: Nuestras ubicaciones - Proporciones consistentes, mejores márgenes */}
          <div className="bg-black rounded-2xl text-center text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2" 
               style={{ width: '360px', height: '360px' }}>
            <div className="h-full flex flex-col justify-center items-center" style={{ padding: '3rem' }}>
              {/* Título centrado vertical y horizontalmente con espacio equilibrado */}
              <div className="flex-1 flex flex-col justify-center items-center text-center space-y-6">
                <h3 className="text-2xl font-bold leading-tight" style={{ 
                  fontFamily: 'Poppins', 
                  fontWeight: 'bold',
                  lineHeight: '1.3'
                }}>
                  Encuentra tu moto
                </h3>
                {/* Texto centrado vertical y horizontalmente sin espacios irregulares */}
                <p className="text-base opacity-90 leading-relaxed text-center" style={{ 
                  lineHeight: '1.5', 
                  textAlign: 'center',
                  fontSize: '16px',
                  maxWidth: '280px',
                  margin: '0 auto'
                }}>
                  Visítanos en cualquiera de nuestras sedes y conoce de cerca tu próxima Hero con nuestros asesores especializados
                </p>
              </div>
              {/* Botón más grande con suficiente espacio arriba y abajo - no pegado a la parte inferior */}
              <div style={{ marginTop: '2rem', marginBottom: '1rem' }}>
                <Button
                  onClick={() => onNavigateToSection && onNavigateToSection('ubicacion')}
                  className="bg-white text-black hover:bg-gray-100 hover:text-gray-800 rounded-lg transition-all duration-300 font-bold w-full transform hover:scale-105"
                  style={{ 
                    fontSize: '16px', 
                    fontFamily: 'Poppins', 
                    fontWeight: 'bold',
                    padding: '16px 32px',
                    minHeight: '56px',
                    width: '100%'
                  }}
                >
                  Ver Ubicaciones
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer 
        onNavigateToPromociones={onNavigateToPromociones}
        onNavigateToCotizacion={onNavigateToCotizacion}
        onNavigateToSection={onNavigateToSection}
        onNavigateToHome={onBack}
        currentView="model-detail"
      />
    </div>
  )
}