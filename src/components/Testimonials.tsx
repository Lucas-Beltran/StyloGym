"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Juan Pérez",
      time: "Entrenando hace 2 años",
      comment: "El cambio físico y mental que logré en POWER GYM superó todas mis expectativas. La calidad de los entrenadores y la tecnología de las máquinas es incomparable.",
      rating: 5,
      image: "/trainer_1.png", // Reuse trainer portraits for premium consistent look
    },
    {
      name: "Sofía Rodríguez",
      time: "Entrenando hace 1 año",
      comment: "Me encanta el ambiente y la comunidad. El plan nutricional combinado con las clases grupales de Spinning me ayudó a cumplir mis metas de pérdida de peso en meses.",
      rating: 5,
      image: "/trainer_2.png",
    },
    {
      name: "Carlos Gómez",
      time: "Entrenando hace 3 años",
      comment: "Excelente la limpieza, el mantenimiento y el orden de los discos. El personal trainer asignado del plan Premium realmente sabe cómo estructurar rutinas seguras y efectivas.",
      rating: 5,
      image: "/trainer_3.png",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handleNext = () => {
    setActiveIndex((activeIndex + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex(
      (activeIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section id="testimonios" className="py-20 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4">
            TESTIMONIOS DE <span className="text-accent">ÉXITO</span>
          </h2>
          <div className="h-1.5 w-24 bg-accent mx-auto mb-4" />
          <p className="text-gray-400 text-base md:text-lg">
            Nuestros socios comparten sus experiencias reales de transformación física y mental.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto min-h-[320px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-card-bg border border-card-border p-8 md:p-12 rounded-lg flex flex-col md:flex-row items-center md:items-start gap-8 shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
            >
              {/* Quote Mark Decoration */}
              <div className="absolute top-6 right-8 text-accent/10 pointer-events-none">
                <Quote className="h-24 w-24 transform rotate-180" />
              </div>

              {/* User Portrait */}
              <div className="relative h-24 w-24 md:h-32 md:w-32 rounded-full overflow-hidden border-2 border-accent flex-shrink-0">
                <Image
                  src={testimonials[activeIndex].image}
                  alt={testimonials[activeIndex].name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 96px, 128px"
                />
              </div>

              {/* Text content */}
              <div className="flex-1 text-center md:text-left space-y-4">
                {/* Stars */}
                <div className="flex justify-center md:justify-start gap-1">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-gray-200 text-base sm:text-lg italic font-light leading-relaxed">
                  &ldquo;{testimonials[activeIndex].comment}&rdquo;
                </p>

                {/* Info */}
                <div>
                  <h4 className="text-white font-bold text-lg">
                    {testimonials[activeIndex].name}
                  </h4>
                  <span className="text-accent text-xs font-semibold uppercase tracking-wider">
                    {testimonials[activeIndex].time}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex items-center space-x-6 z-20">
            <button
              onClick={handlePrev}
              className="p-3 bg-card-bg border border-card-border text-gray-400 hover:text-white rounded-full hover:border-accent transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            {/* Dots */}
            <div className="flex space-x-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    activeIndex === i ? "w-8 bg-accent" : "w-2.5 bg-white/20"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="p-3 bg-card-bg border border-card-border text-gray-400 hover:text-white rounded-full hover:border-accent transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
