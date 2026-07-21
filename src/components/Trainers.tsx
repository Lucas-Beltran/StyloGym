"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram, Twitter, ShieldCheck } from "lucide-react";

export default function Trainers() {
  const trainers = [
    {
      name: "Marcus Vance",
      specialty: "Preparador Físico de Alto Rendimiento",
      experience: "8 años de experiencia · Ex-atleta Olímpico",
      image: "/trainer_1.png",
      socials: { instagram: "#", twitter: "#" },
    },
    {
      name: "Elena Rostova",
      specialty: "Especialista en Biomecánica y Fuerza",
      experience: "6 años de experiencia · Lic. en Kinesiología",
      image: "/trainer_2.png",
      socials: { instagram: "#", twitter: "#" },
    },
    {
      name: "Damián Silva",
      specialty: "Coaching de Boxeo e Híbrido",
      experience: "10 años de experiencia · Entrenador Certificado WBA",
      image: "/trainer_3.png",
      socials: { instagram: "#", twitter: "#" },
    },
  ];

  return (
    <section id="entrenadores" className="py-20 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4">
            NUESTROS <span className="text-accent">ENTRENADORES</span>
          </h2>
          <div className="h-1.5 w-24 bg-accent mx-auto mb-4" />
          <p className="text-gray-400 text-base md:text-lg">
            Guiado por profesionales con certificaciones internacionales enfocados en tu biomecánica y seguridad.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card-bg border border-card-border rounded-lg overflow-hidden group hover:border-accent/40 transition-all flex flex-col justify-between"
            >
              {/* Photo */}
              <div className="relative aspect-3/4 overflow-hidden w-full bg-zinc-900">
                <Image
                  src={trainer.image}
                  alt={`Entrenador ${trainer.name}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Overlaid Info */}
                <div className="absolute bottom-0 left-0 w-full p-6 text-left">
                  <div className="flex items-center gap-1.5 mb-1 text-accent">
                    <ShieldCheck className="h-4.5 w-4.5" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Coach Certificado</span>
                  </div>
                  <h3 className="text-2xl font-black text-white">{trainer.name}</h3>
                  <p className="text-accent text-xs font-bold uppercase mt-1 tracking-wide">
                    {trainer.specialty}
                  </p>
                </div>
              </div>

              {/* Specs & Socials */}
              <div className="p-6 bg-card-bg flex items-center justify-between border-t border-white/5">
                <span className="text-gray-400 text-xs font-medium">
                  {trainer.experience}
                </span>
                <div className="flex space-x-3">
                  <a
                    href={trainer.socials.instagram}
                    className="p-2 bg-white/5 hover:bg-accent text-white hover:text-white rounded-sm transition-all"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a
                    href={trainer.socials.twitter}
                    className="p-2 bg-white/5 hover:bg-accent text-white hover:text-white rounded-sm transition-all"
                    aria-label="Twitter"
                  >
                    <Twitter className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
