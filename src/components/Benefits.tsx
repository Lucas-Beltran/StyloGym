"use client";

import { motion } from "framer-motion";
import { Dumbbell, Users, ClipboardList, Flame, LineChart, Sparkles } from "lucide-react";

export default function Benefits() {
  const benefits = [
    {
      icon: <Dumbbell className="h-8 w-8 text-accent" />,
      title: "Equipamiento Elite",
      desc: "Máquinas biomecánicas avanzadas e importadas de alta gama para optimizar tu entrenamiento biomecánico.",
    },
    {
      icon: <Users className="h-8 w-8 text-accent" />,
      title: "Instructores Pro",
      desc: "Kinesiólogos y entrenadores de alto rendimiento listos para diseñar tu mejor versión.",
    },
    {
      icon: <ClipboardList className="h-8 w-8 text-accent" />,
      title: "Planes Personalizados",
      desc: "Programaciones a medida adaptadas a tus objetivos, ya sea fuerza, hipertrofia o resistencia.",
    },
    {
      icon: <Flame className="h-8 w-8 text-accent" />,
      title: "Clases Grupales",
      desc: "Spinning, boxeo, funcional, yoga y cross-training liderados por entrenadores dinámicos.",
    },
    {
      icon: <LineChart className="h-8 w-8 text-accent" />,
      title: "Seguimiento Tracker",
      desc: "Monitoreo continuo de bioimpedancia y métricas físicas para auditar tu evolución real.",
    },
    {
      icon: <Sparkles className="h-8 w-8 text-accent" />,
      title: "Ambiente Motivador",
      desc: "Audio envolvente, iluminación controlada y una comunidad enfocada en empujar límites.",
    },
  ];

  return (
    <section id="beneficios" className="py-20 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4">
            ¿POR QUÉ ELEGIR <span className="text-accent">POWER GYM</span>?
          </h2>
          <div className="h-1.5 w-24 bg-accent mx-auto mb-4" />
          <p className="text-gray-400 text-base md:text-lg">
            Combinamos tecnología biomecánica de punta, entrenadores de nivel olímpico y planes basados en ciencia.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-card-bg border border-card-border p-8 rounded-lg hover:border-accent/40 hover:shadow-[0_10px_30px_rgba(229,9,20,0.1)] transition-all group"
            >
              <div className="mb-6 p-4 w-fit bg-white/5 rounded-sm group-hover:bg-accent/10 transition-colors">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                {benefit.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                {benefit.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
