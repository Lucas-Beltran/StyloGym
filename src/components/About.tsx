"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const stats = [
    { value: "1000+", label: "Socios Activos" },
    { value: "15", label: "Coaches Pro" },
    { value: "10", label: "Años Cambiando Vidas" },
    { value: "98%", label: "Satisfacción Total" },
  ];

  const values = [
    "Compromiso absoluto con tus metas.",
    "Comunidad unida, motivadora y libre de prejuicios.",
    "Metodologías de entrenamiento validadas por la ciencia.",
    "Higiene constante y mantenimiento diario de equipos.",
  ];

  return (
    <section id="nosotros" className="py-20 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative aspect-4/3 w-full rounded-lg overflow-hidden border border-white/10 group shadow-[0_10px_40px_rgba(0,0,0,0.8)]"
          >
            <Image
              src="/about_gym.png"
              alt="Instalaciones de POWER GYM"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
          </motion.div>

          {/* Right Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 space-y-6 md:space-y-8"
          >
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">Nuestra Historia</span>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
                FORJANDO <span className="text-accent">CAMPEONES</span> DIARIOS
              </h2>
              <div className="h-1.5 w-16 bg-accent" />
            </div>

            <p className="text-gray-300 text-sm md:text-base leading-relaxed font-light">
              Nacimos hace 10 años con un propósito claro: redefinir la experiencia del fitness. No somos solo un espacio con máquinas; somos un ecosistema diseñado para potenciar tu salud física, mental y atlética bajo la supervisión de entrenadores certificados.
            </p>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">Filosofía & Valores</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {values.map((val, i) => (
                  <div key={i} className="flex items-start space-x-2">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-gray-400 text-xs md:text-sm font-medium">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10">
              {stats.map((stat, i) => (
                <div key={i} className="text-center p-3 bg-white/5 rounded-sm border border-white/5">
                  <div className="text-2xl md:text-3xl font-black text-white">{stat.value}</div>
                  <div className="text-[10px] md:text-xs text-gray-400 uppercase font-semibold tracking-wider mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
