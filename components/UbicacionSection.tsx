'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react'

export function UbicacionSection() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [selectedSede, setSelectedSede] = useState<string | null>(null)

  const regions = {
    antioquia: {
      name: 'Antioquia',
      sedes: {
        bello: {
          name: 'Sede Bello',
          phone: '+57 (4) 456-7890',
          schedule: 'Lunes a Viernes: 8:00 AM - 6:00 PM\nSábados: 8:00 AM - 5:00 PM\nDomingos: 9:00 AM - 3:00 PM',
          mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0756!2d-75.5636!3d6.3356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e442f4d7c8b8c8d%3A0x7a8f9b2c1d3e4f5g!2sCra.%2048%20%2346-13%2C%20Bello%2C%20Antioquia!5e0!3m2!1ses!2sco!4v1620000000000!5m2!1ses!2sco',
          googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=6.3356,-75.5636&query_place_id=ChIJjYy8fE1BEo4RZ_U-Jwks-no'
        },
        envigado: {
          name: 'Sede Envigado',
          phone: '+57 (4) 321-6549',
          schedule: 'Lunes a Viernes: 8:00 AM - 6:00 PM\nSábados: 8:00 AM - 5:00 PM\nDomingos: 9:00 AM - 3:00 PM',
          mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.4528!2d-75.5773!3d6.1642!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e468279c3b5f8a7%3A0x9b8c7d6e5f4a3b2c!2sCalle%2038A%20Sur%20%2341-57%2C%20Envigado%2C%20Antioquia!5e0!3m2!1ses!2sco!4v1620000000000!5m2!1ses!2sco',
          googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=6.1642,-75.5773&query_place_id=ChIJp_i1w3lGEo4RLDujUlY9jZs'
        }
      }
    },
    cundinamarca: {
      name: 'Cundinamarca',
      sedes: {
        bogotaCentro: {
          name: 'Bogotá Centro',
          phone: '+57 (1) 234-5678',
          schedule: 'Lunes a Viernes: 8:00 AM - 6:00 PM\nSábados: 8:00 AM - 5:00 PM\nDomingos: 9:00 AM - 3:00 PM',
          mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.8!2d-74.0810!3d4.6097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9bfd2da6cb29%3A0x239d635520a33914!2sCalle%2019%20%2368-45%2C%20Bogot%C3%A1!5e0!3m2!1ses!2sco!4v1620000000000!5m2!1ses!2sco',
          googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=4.6097,-74.0810&query_place_id=ChIJKcs602LfqI4RFDOTClUgPSM'
        },
        bogotaChapinero: {
          name: 'Bogotá Chapinero',
          phone: '+57 (1) 987-6543',
          schedule: 'Lunes a Viernes: 8:00 AM - 6:00 PM\nSábados: 8:00 AM - 5:00 PM\nDomingos: 9:00 AM - 3:00 PM',
          mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.2!2d-74.0584!3d4.6753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9a3b2da6cb29%3A0x239d635520a33915!2sCarrera%2013%20%2385-32%2C%20Bogot%C3%A1!5e0!3m2!1ses!2sco!4v1620000000001!5m2!1ses!2sco',
          googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=4.6753,-74.0584&query_place_id=ChIJKcs602LfqI4RFDOTClUgPSN'
        }
      }
    }
  }

  const handleRegionSelect = (regionKey: string) => {
    setSelectedRegion(regionKey)
    setSelectedSede(null)
  }

  const handleSedeSelect = (sedeKey: string) => {
    setSelectedSede(sedeKey)
  }

  const getCurrentSede = () => {
    if (!selectedRegion || !selectedSede) return null
    return regions[selectedRegion as keyof typeof regions]?.sedes[selectedSede as keyof typeof regions.antioquia.sedes]
  }

  const handleOpenGoogleMaps = () => {
    const currentSede = getCurrentSede()
    if (currentSede && 'googleMapsUrl' in currentSede) {
      window.open(currentSede.googleMapsUrl, '_blank')
    }
  }

  const currentSede = getCurrentSede()

  return (
    <section id="ubicacion" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-brand-black mb-4">
            Nuestras Ubicaciones
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Encuentra nuestros concesionarios oficiales Hero en las principales ciudades de Colombia
          </p>
        </div>

        {/* Contenedor principal con filtros */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          {/* Filtros Regionales */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-brand-black mb-6 text-center">
              Selecciona tu región
            </h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {Object.entries(regions).map(([regionKey, region]) => (
                <Button
                  key={regionKey}
                  onClick={() => handleRegionSelect(regionKey)}
                  variant={selectedRegion === regionKey ? "default" : "outline"}
                  size="lg"
                  className={`px-8 py-3 ${
                    selectedRegion === regionKey
                      ? "bg-brand-red hover:bg-red-700 text-white"
                      : "border-brand-red text-brand-red hover:bg-brand-red hover:text-white"
                  } transition-all duration-300`}
                >
                  {region.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Subfiltros por Sede */}
          {selectedRegion && (
            <div className="mb-8">
              <h4 className="text-xl font-semibold text-brand-black mb-4 text-center">
                Selecciona la sede en {regions[selectedRegion as keyof typeof regions].name}
              </h4>
              <div className="flex flex-wrap gap-3 justify-center">
                {Object.entries(regions[selectedRegion as keyof typeof regions].sedes).map(([sedeKey, sede]) => (
                  <Button
                    key={sedeKey}
                    onClick={() => handleSedeSelect(sedeKey)}
                    variant={selectedSede === sedeKey ? "default" : "outline"}
                    className={`${
                      selectedSede === sedeKey
                        ? "bg-brand-red hover:bg-red-700 text-white"
                        : "border-gray-300 text-gray-700 hover:bg-brand-red hover:text-white hover:border-brand-red"
                    } transition-all duration-300`}
                  >
                    {sede.name}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Información de la sede seleccionada */}
          {currentSede && (
            <div className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Mapa */}
                <div className="order-2 lg:order-1">
                  <div className="relative h-96 bg-gray-200 rounded-xl overflow-hidden shadow-lg">
                    <iframe
                      src={currentSede.mapUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-xl"
                    ></iframe>
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-lg shadow-md">
                      <p className="text-sm font-semibold text-brand-black flex items-center">
                        <MapPin size={16} className="mr-1 text-brand-red" />
                        {currentSede.name}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Información de contacto */}
                <div className="order-1 lg:order-2">
                  <Card className="h-96 border-2 border-gray-200">
                    <CardContent className="p-8 h-full flex flex-col justify-center">
                      <h5 className="text-2xl font-bold text-brand-black mb-6">
                        {currentSede.name}
                      </h5>
                      
                      {/* Teléfono */}
                      <div className="mb-6">
                        <div className="flex items-center mb-3">
                          <Phone className="w-5 h-5 text-brand-red mr-3" />
                          <h6 className="font-semibold text-brand-black">Teléfono de contacto</h6>
                        </div>
                        <p className="text-lg text-gray-700 ml-8">
                          {currentSede.phone}
                        </p>
                      </div>

                      {/* Horarios */}
                      <div>
                        <div className="flex items-center mb-3">
                          <Clock className="w-5 h-5 text-brand-red mr-3" />
                          <h6 className="font-semibold text-brand-black">Horario de atención</h6>
                        </div>
                        <div className="ml-8 text-gray-700">
                          {currentSede.schedule.split('\n').map((line, index) => (
                            <p key={index} className="mb-1">{line}</p>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Botón "Abrir con Google Maps" */}
              <div className="text-center">
                <Button
                  onClick={handleOpenGoogleMaps}
                  className="bg-brand-red hover:bg-red-700 text-white px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 flex items-center gap-2 mx-auto"
                >
                  <ExternalLink size={20} />
                  Abrir con Google Maps
                </Button>
              </div>
            </div>
          )}

          {/* Mensaje inicial */}
          {!selectedRegion && (
            <div className="text-center py-12">
              <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">
                Selecciona una región para ver nuestras sedes disponibles
              </p>
            </div>
          )}

          {selectedRegion && !selectedSede && (
            <div className="text-center py-12">
              <MapPin className="w-16 h-16 text-brand-red mx-auto mb-4" />
              <p className="text-gray-600 text-lg">
                Ahora selecciona una sede para ver su ubicación y contacto
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}