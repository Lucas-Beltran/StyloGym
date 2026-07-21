"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Eye } from "lucide-react";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [selectedImgIndex, setSelectedImgIndex] = useState<number | null>(null);

  const categories = ["Todos", "Instalaciones", "Máquinas", "Clases"];

  const items = [
    {
      src: "/about_gym.png",
      category: "Instalaciones",
      title: "Sala de Musculación Principal",
    },
    {
      src: "/hero_bg.png",
      category: "Clases",
      title: "Zona de Cross-Training Intensivo",
    },
    {
      src: "/about_gym.png",
      category: "Máquinas",
      title: "Equipos Biomecánicos Pro",
    },
    {
      src: "/trainer_1.png",
      category: "Clases",
      title: "Entrenamiento Personalizado de Fuerza",
    },
    {
      src: "/trainer_2.png",
      category: "Clases",
      title: "Clases de Funcional Colectivas",
    },
    {
      src: "/trainer_3.png",
      category: "Instalaciones",
      title: "Área de Combate y Boxeo",
    },
  ];

  const filteredItems =
    activeCategory === "Todos"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    // Find the index in the filtered list
    setSelectedImgIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImgIndex(null);
  };

  const showNext = () => {
    if (selectedImgIndex === null) return;
    setSelectedImgIndex((selectedImgIndex + 1) % filteredItems.length);
  };

  const showPrev = () => {
    if (selectedImgIndex === null) return;
    setSelectedImgIndex(
      (selectedImgIndex - 1 + filteredItems.length) % filteredItems.length
    );
  };

  return (
    <section id="galeria" className="py-20 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4">
            NUESTRAS <span className="text-accent">INSTALACIONES</span>
          </h2>
          <div className="h-1.5 w-24 bg-accent mx-auto mb-4" />
          <p className="text-gray-400 text-base md:text-lg">
            Explora las áreas de entrenamiento de alto rendimiento equipadas para maximizar tus resultados.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setSelectedImgIndex(null);
              }}
              className={`px-6 py-2.5 text-sm font-bold uppercase tracking-wider rounded-sm transition-all duration-200 ${
                activeCategory === category
                  ? "bg-accent text-white shadow-[0_4px_15px_rgba(229,9,20,0.3)]"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry / Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={`${item.title}-${idx}`}
                className="relative aspect-4/3 overflow-hidden rounded-lg border border-white/10 bg-zinc-900 group cursor-pointer"
                onClick={() => openLightbox(idx)}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center gap-2">
                  <div className="p-3 bg-accent rounded-full text-white shadow-lg">
                    <Eye className="h-6 w-6" />
                  </div>
                  <h3 className="text-white font-bold text-lg px-4 text-center mt-2">
                    {item.title}
                  </h3>
                  <span className="text-accent text-xs font-semibold uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Pop-up Modal */}
      <AnimatePresence>
        {selectedImgIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-10"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 text-gray-400 hover:text-white bg-white/5 rounded-full hover:bg-white/10 z-50 transition-colors"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={showPrev}
              className="absolute left-4 p-3 text-gray-400 hover:text-white bg-white/5 rounded-full hover:bg-white/10 z-50 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>
            <button
              onClick={showNext}
              className="absolute right-4 p-3 text-gray-400 hover:text-white bg-white/5 rounded-full hover:bg-white/10 z-50 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="h-8 w-8" />
            </button>

            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative w-full max-w-4xl aspect-16/10 rounded-lg overflow-hidden border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filteredItems[selectedImgIndex].src}
                alt={filteredItems[selectedImgIndex].title}
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />
              {/* Caption */}
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                <span className="text-accent text-xs font-bold uppercase tracking-wider">
                  {filteredItems[selectedImgIndex].category}
                </span>
                <h3 className="text-white text-xl font-black mt-1">
                  {filteredItems[selectedImgIndex].title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
