"use client";

import { motion } from "framer-motion";
import { Users, Award, ShieldCheck } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as any,
      },
    },
  };

  const stats = [
    { icon: <Users className="h-6 w-6 text-accent" />, value: "+1000", label: "Socios Activos" },
    { icon: <ShieldCheck className="h-6 w-6 text-accent" />, value: "+15", label: "Entrenadores Certificados" },
    { icon: <Award className="h-6 w-6 text-accent" />, value: "+10 Años", label: "De Experiencia" },
  ];

  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-black pt-20"
    >
      {/* Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/hero_bg.png')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/70 to-black/45 z-10" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center lg:text-left py-12 md:py-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Main Copy */}
          <div className="lg:col-span-8 flex flex-col justify-center space-y-6 md:space-y-8">
            <motion.div variants={itemVariants} className="space-y-4">
              <span className="inline-block px-3 py-1 text-xs font-semibold tracking-widest text-accent uppercase bg-accent/15 border border-accent/20 rounded-sm">
                Elite Training Center
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight text-white leading-tight">
                TRANFORMA TU CUERPO.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-red-500 to-white">
                  SUPERA TUS LÍMITES.
                </span>
              </h1>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light"
            >
              Entrena con los mejores profesionales y alcanza tus objetivos más rápido. Equipamiento de última generación y una comunidad enfocada en el éxito.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#contacto"
                className="w-full sm:w-auto text-center px-8 py-4 bg-accent hover:bg-accent-hover text-white text-base font-bold rounded-sm transition-all transform active:scale-98 shadow-[0_4px_20px_rgba(229,9,20,0.5)]"
              >
                Comenzar Hoy
              </a>
              <a
                href="#planes"
                className="w-full sm:w-auto text-center px-8 py-4 bg-transparent border border-white/20 hover:bg-white/10 text-white text-base font-bold rounded-sm transition-colors"
              >
                Ver Planes
              </a>
            </motion.div>
          </div>

          {/* Side/Bottom Stats */}
          <div className="lg:col-span-4 lg:pl-8">
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:grid-cols-1 bg-black/40 backdrop-blur-md p-6 md:p-8 rounded-lg border border-white/5"
            >
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-4 lg:py-4 first:pt-0 last:pb-0 lg:border-b lg:border-white/10 lg:last:border-b-0"
                >
                  <div className="p-3 bg-white/5 rounded-sm">{stat.icon}</div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-white">{stat.value}</div>
                    <div className="text-xs sm:text-sm text-gray-400 font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Aesthetic bottom divider */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent z-20 pointer-events-none" />
    </section>
  );
}
