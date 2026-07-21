"use client";

import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#inicio" className="text-2xl font-black tracking-wider text-white">
              POWER<span className="text-accent font-bold">GYM</span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              Centro de entrenamiento de élite enfocado en el alto rendimiento, biomecánica y superación de límites personales.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/5 hover:bg-accent text-gray-400 hover:text-white rounded-sm transition-all"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/5 hover:bg-accent text-gray-400 hover:text-white rounded-sm transition-all"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/5 hover:bg-accent text-gray-400 hover:text-white rounded-sm transition-all"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">Contacto y Ubicación</h3>
            <ul className="space-y-4 text-gray-400 text-sm font-light">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span>Av. Corrientes 1234, Buenos Aires, Argentina</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-accent flex-shrink-0" />
                <span>+54 11 1234-5678</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-accent flex-shrink-0" />
                <span>contacto@powergym.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium text-gray-300">Lunes a Viernes</div>
                  <div>06:00 - 23:00 hs</div>
                  <div className="font-medium text-gray-300 mt-1">Sábados</div>
                  <div>08:00 - 20:00 hs</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Map Section */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">Ubicación del Gimnasio</h3>
            <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-white/10 bg-zinc-900 group">
              {/* Styled map representation */}
              <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity grayscale group-hover:scale-105 transition-transform duration-700"
                   style={{ backgroundImage: "url('/about_gym.png')" }} />
              <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center p-4">
                <MapPin className="h-8 w-8 text-accent animate-bounce mb-2" />
                <span className="text-white font-bold text-xs uppercase tracking-wider">
                  Ver en Google Maps
                </span>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 z-10"
                  aria-label="Google Maps"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="h-px bg-white/10 my-8" />

        {/* Bottom section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left text-xs text-gray-500">
          <p>&copy; {currentYear} POWER GYM. Todos los derechos reservados.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-accent transition-colors">Términos de Servicio</a>
            <a href="#" className="hover:text-accent transition-colors">Política de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
