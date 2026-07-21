"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Nosotros", href: "#nosotros" },
    { name: "Beneficios", href: "#beneficios" },
    { name: "Planes", href: "#planes" },
    { name: "Entrenadores", href: "#entrenadores" },
    { name: "Horarios", href: "#horarios" },
    { name: "Galería", href: "#galeria" },
    { name: "IMC", href: "#imc" },
    { name: "Contacto", href: "#contacto" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-black/90 backdrop-blur-md border-b border-white/10 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#inicio" className="text-2xl font-black tracking-wider text-white">
              POWER<span className="text-accent font-bold">GYM</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors hover:bg-white/5 rounded-md"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Call to Action Button */}
          <div className="hidden md:flex items-center">
            <a
              href="#planes"
              className="inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-sm font-bold rounded-sm text-white bg-accent hover:bg-accent-hover transform active:scale-95 transition-all shadow-[0_0_15px_rgba(229,9,20,0.4)]"
            >
              Inscribirme Ahora
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/5 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-screen opacity-100 border-b border-white/10 bg-black/95" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-gray-300 hover:text-white px-3 py-2.5 rounded-md text-base font-medium transition-colors hover:bg-white/5"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 pb-2 px-3">
            <a
              href="#planes"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-5 py-3 border border-transparent text-base font-bold rounded-sm text-white bg-accent hover:bg-accent-hover transition-colors"
            >
              Inscribirme Ahora
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
