import Image from "next/image";

export default function Home() {
  const whatsappMessage = encodeURIComponent(
    "¡Acepto mi amor! Estoy lista para cocinar contigo y celebrar nuestro segundo 7 de diciembre juntos. Te espero a la 1pm"
  );
  const whatsappUrl = `https://wa.me/573173503132?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-100 to-orange-200 flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      <div className="max-w-2xl w-full relative z-10">
        <div className="bg-white/95 border-2 border-orange-400 rounded-3xl shadow-2xl shadow-orange-300/50 p-8 sm:p-12 md:p-16">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mb-4 tracking-tight" style={{ fontFamily: 'var(--font-playfair)' }}>
              Mi amor
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto mb-6"></div>
          </div>

          {/* Main Content */}
          <div className="space-y-8 mb-10">
            <p className="text-xl sm:text-2xl text-gray-800 leading-relaxed text-center font-bold" style={{ fontFamily: 'var(--font-cormorant)' }}>
              Te invito a cocinar juntos
            </p>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 border-2 border-orange-300 rounded-2xl p-6 sm:p-8">
              <div className="space-y-6 text-center">
                <div>
                  <p className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>
                    7 de Diciembre, 2025
                  </p>
                  <p className="text-xl sm:text-2xl text-gray-800 font-bold" style={{ fontFamily: 'var(--font-cormorant)' }}>
                    A la 1:00 PM
                  </p>
                </div>
                
                <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto my-6"></div>
                
                <div className="space-y-4 text-left">
                  <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-bold" style={{ fontFamily: 'var(--font-cormorant)' }}>
                    Mi vida, es nuestro segundo 7 de diciembre juntos y debemos celebrarlo. Este día es especial porque representa otro año de nuestra historia, de nuestros momentos, de nuestro amor creciendo día a día.
                  </p>
                  
                  <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-bold" style={{ fontFamily: 'var(--font-cormorant)' }}>
                    Quiero que pasemos este día amándonos y siendo felices como siempre. No hay nada que me haga más feliz que compartir contigo, especialmente cuando cocinamos juntos. Hay algo mágico en preparar algo rico para el almuerzo mientras nos reímos, hablamos y disfrutamos de nuestra compañía.
                  </p>
                  
                  <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-bold pt-2" style={{ fontFamily: 'var(--font-cormorant)' }}>
                    Te recogeré a la 1pm y juntos haremos de este día algo inolvidable. Estoy ansioso por verte, por abrazarte y por crear juntos algo delicioso mientras celebramos nuestro amor.
                  </p>
                </div>
              </div>
            </div>

            {/* Instagram Reel Link */}
            <div className="text-center mb-8">
              <a
                href="https://www.instagram.com/reel/DNTWiQauj7q/?igsh=MWNxaDByejJrdjhhMA=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-500 transition-colors text-base sm:text-lg font-bold underline underline-offset-4"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                Ver la receta en Instagram
              </a>
            </div>

            {/* Image */}
            <div className="mb-10 flex justify-center">
              <div className="relative w-full max-w-xs aspect-square rounded-2xl overflow-hidden border-2 border-orange-400/50 shadow-lg">
                <Image
                  src="/plato.jpeg"
                  alt="Plato delicioso"
                  width={300}
                  height={300}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* WhatsApp Button */}
          <div className="text-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-xl sm:text-2xl px-10 sm:px-14 py-5 sm:py-6 rounded-full shadow-lg shadow-orange-300/50 hover:shadow-xl hover:shadow-orange-400/70 transition-all duration-300 transform hover:scale-105 active:scale-95 border-2 border-orange-400"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Acepto mi amor
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
