"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

export default function Schedule() {
  const scheduleData = [
    {
      activity: "Musculación / Fuerza",
      mon: "06:00 - 23:00",
      tue: "06:00 - 23:00",
      wed: "06:00 - 23:00",
      thu: "06:00 - 23:00",
      fri: "06:00 - 23:00",
      sat: "08:00 - 20:00",
    },
    {
      activity: "Cross Training",
      mon: "08:00 | 19:30",
      tue: "09:00 | 18:30",
      wed: "08:00 | 19:30",
      thu: "09:00 | 18:30",
      fri: "08:00 | 19:30",
      sat: "10:00",
    },
    {
      activity: "Spinning Pro",
      mon: "07:00 | 18:00",
      tue: "08:00 | 19:00",
      wed: "07:00 | 18:00",
      thu: "08:00 | 19:00",
      fri: "07:00 | 18:00",
      sat: "09:00",
    },
    {
      activity: "Entrenamiento Funcional",
      mon: "09:00 | 17:00",
      tue: "07:00 | 17:00",
      wed: "09:00 | 17:00",
      thu: "07:00 | 17:00",
      fri: "09:00 | 17:00",
      sat: "11:00",
    },
    {
      activity: "Boxeo Competitivo",
      mon: "20:30",
      tue: "12:00",
      wed: "20:30",
      thu: "12:00",
      fri: "20:30",
      sat: "14:00",
    },
    {
      activity: "Yoga / Flexibilidad",
      mon: "10:30",
      tue: "20:00",
      wed: "10:30",
      thu: "20:00",
      fri: "10:30",
      sat: "12:00",
    },
  ];

  return (
    <section id="horarios" className="py-20 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4">
            CRONOGRAMA DE <span className="text-accent">CLASES</span>
          </h2>
          <div className="h-1.5 w-24 bg-accent mx-auto mb-4" />
          <p className="text-gray-400 text-base md:text-lg">
            Organiza tu semana y reserva tu cupo a través de la app oficial de socios o por WhatsApp.
          </p>
        </div>

        {/* Schedule Table Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="w-full overflow-x-auto rounded-lg border border-card-border bg-card-bg shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        >
          <table className="min-w-full divide-y divide-white/10 text-left border-collapse">
            <thead>
              <tr className="bg-black/40">
                <th className="px-6 py-5 text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                  <Calendar className="h-4.5 w-4.5 text-accent" /> Actividad
                </th>
                <th className="px-4 py-5 text-sm font-bold uppercase tracking-wider text-gray-300">Lunes</th>
                <th className="px-4 py-5 text-sm font-bold uppercase tracking-wider text-gray-300">Martes</th>
                <th className="px-4 py-5 text-sm font-bold uppercase tracking-wider text-gray-300">Miércoles</th>
                <th className="px-4 py-5 text-sm font-bold uppercase tracking-wider text-gray-300">Jueves</th>
                <th className="px-4 py-5 text-sm font-bold uppercase tracking-wider text-gray-300">Viernes</th>
                <th className="px-4 py-5 text-sm font-bold uppercase tracking-wider text-gray-300">Sábado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 bg-transparent">
              {scheduleData.map((row, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-white/5 transition-colors duration-150"
                >
                  <td className="px-6 py-5 text-base font-bold text-white whitespace-nowrap">
                    {row.activity}
                  </td>
                  <td className="px-4 py-5 text-sm text-gray-300 whitespace-nowrap font-light">
                    {row.mon}
                  </td>
                  <td className="px-4 py-5 text-sm text-gray-300 whitespace-nowrap font-light">
                    {row.tue}
                  </td>
                  <td className="px-4 py-5 text-sm text-gray-300 whitespace-nowrap font-light">
                    {row.wed}
                  </td>
                  <td className="px-4 py-5 text-sm text-gray-300 whitespace-nowrap font-light">
                    {row.thu}
                  </td>
                  <td className="px-4 py-5 text-sm text-gray-300 whitespace-nowrap font-light">
                    {row.fri}
                  </td>
                  <td className="px-4 py-5 text-sm text-gray-300 whitespace-nowrap font-light">
                    {row.sat}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
