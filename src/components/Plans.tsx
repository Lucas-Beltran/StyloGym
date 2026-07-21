"use client";

import { Check, Flame } from "lucide-react";
import { motion } from "framer-motion";

export default function Plans() {
  const plans = [
    {
      name: "PLAN BÁSICO",
      price: "$29",
      period: "mes",
      desc: "Perfecto para entrenar a tu propio ritmo.",
      features: [
        "Acceso completo a sala de musculación",
        "Rutina de entrenamiento básica e inicial",
        "Acceso a vestuarios y duchas premium",
        "Acceso a locker diario",
      ],
      popular: false,
      waMessage: "Hola, quiero información sobre el Plan Básico del gimnasio.",
    },
    {
      name: "PLAN PRO",
      price: "$49",
      period: "mes",
      desc: "La mejor opción para entrenar en comunidad.",
      features: [
        "Acceso completo a sala de musculación",
        "Acceso a todas las clases grupales",
        "Rutina personalizada por instructor",
        "Seguimiento corporal mensual (InBody)",
        "Acceso a vestuarios y duchas premium",
      ],
      popular: false,
      waMessage: "Hola, quiero información sobre el Plan Pro del gimnasio.",
    },
    {
      name: "PLAN PREMIUM",
      price: "$79",
      period: "mes",
      desc: "El máximo rendimiento con guía especializada.",
      features: [
        "Todo lo incluido en el Plan Pro",
        "Personal Trainer asignado (3x por semana)",
        "Plan Nutricional adaptado por nutricionista",
        "Seguimiento y re-evaluación quincenal",
        "Bebida isotónica o shake de proteína diario",
        "Prioridad de reserva en clases",
      ],
      popular: true,
      waMessage: "Hola, quiero información sobre el Plan Premium del gimnasio.",
    },
  ];

  return (
    <section id="planes" className="py-20 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4">
            MEMBRESÍAS Y <span className="text-accent">PLANES</span>
          </h2>
          <div className="h-1.5 w-24 bg-accent mx-auto mb-4" />
          <p className="text-gray-400 text-base md:text-lg">
            Elige el plan ideal para tu nivel de compromiso. Sin matrícula oculta, cancela cuando quieras.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => {
            const encodedText = encodeURIComponent(plan.waMessage);
            const waUrl = `https://wa.me/541112345678?text=${encodedText}`;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col justify-between bg-card-bg border rounded-lg p-8 transition-all ${
                  plan.popular
                    ? "border-accent shadow-[0_15px_40px_rgba(229,9,20,0.15)] md:-translate-y-4 scale-[1.02] z-10"
                    : "border-card-border hover:border-white/20"
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-accent text-white text-xs font-black tracking-widest uppercase py-1.5 px-4 rounded-full flex items-center gap-1 shadow-lg">
                    <Flame className="h-3.5 w-3.5 fill-white" /> Recomendado
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-black tracking-wider text-gray-400 uppercase mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline mb-4">
                    <span className="text-5xl font-black text-white">{plan.price}</span>
                    <span className="text-gray-400 ml-2 font-medium">/{plan.period}</span>
                  </div>
                  <p className="text-gray-400 text-sm mb-6 font-light">{plan.desc}</p>

                  <div className="h-px bg-white/10 mb-6" />

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start text-sm md:text-base text-gray-300">
                        <Check className="h-5 w-5 text-accent flex-shrink-0 mr-3 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full py-3.5 text-center font-bold rounded-sm transition-all transform active:scale-98 ${
                    plan.popular
                      ? "bg-accent hover:bg-accent-hover text-white shadow-[0_4px_15px_rgba(229,9,20,0.4)]"
                      : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                  }`}
                >
                  Elegir Plan
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
