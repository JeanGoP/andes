'use client'

export function VideoSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 md:px-8">
        {/* Título centrado */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-black mb-4">
            Conoce más sobre la marca Hero
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubre la innovación y calidad que respalda cada motocicleta Hero
          </p>
        </div>

        {/* Video de YouTube - Embed responsivo */}
        <div className="max-w-5xl mx-auto">
          <div className="relative aspect-video bg-gray-200 rounded-xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.youtube.com/embed/ypnxjlgst5I"
              title="Conoce más sobre la marca Hero - Hero MotoCorp"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>

        {/* Información adicional */}
        <div className="text-center mt-12">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold text-brand-black mb-3">
                Innovación Constante
              </h3>
              <p className="text-gray-600">
                Hero MotoCorp lidera el mercado mundial con tecnología de vanguardia y diseños revolucionarios.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold text-brand-black mb-3">
                Calidad Garantizada
              </h3>
              <p className="text-gray-600">
                Cada motocicleta pasa por rigurosos controles de calidad para asegurar el mejor rendimiento.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold text-brand-black mb-3">
                Experiencia Global
              </h3>
              <p className="text-gray-600">
                Con presencia en más de 40 países, Hero es sinónimo de confiabilidad y excelencia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}