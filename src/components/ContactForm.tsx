"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    objective: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "El nombre es obligatorio.";
    if (!formData.email.trim()) {
      tempErrors.email = "El correo electrónico es obligatorio.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Introduce un correo electrónico válido.";
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = "El teléfono es obligatorio.";
    } else if (!/^\+?[0-9]{7,15}$/.test(formData.phone.replace(/\s+/g, ""))) {
      tempErrors.phone = "Introduce un número de teléfono válido.";
    }
    if (!formData.objective) tempErrors.objective = "Por favor, selecciona un objetivo.";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");

    // Simulate API request
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", objective: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className="py-20 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4">
            SOLICITA <span className="text-accent">INFORMACIÓN</span>
          </h2>
          <div className="h-1.5 w-24 bg-accent mx-auto mb-4" />
          <p className="text-gray-400 text-base md:text-lg">
            Completa el formulario y un asesor comercial se pondrá en contacto contigo hoy mismo.
          </p>
        </div>

        {/* Contact Form Card */}
        <div className="max-w-xl mx-auto bg-card-bg border border-card-border p-8 rounded-lg shadow-[0_15px_30px_rgba(0,0,0,0.6)]">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-10 space-y-4"
              >
                <div className="p-4 bg-green-500/10 text-green-500 rounded-full inline-block">
                  <CheckCircle2 className="h-12 w-12" />
                </div>
                <h3 className="text-2xl font-black text-white">¡Solicitud Enviada!</h3>
                <p className="text-gray-400 text-sm max-w-sm mx-auto">
                  Gracias por tu interés en POWER GYM. Un asesor se comunicará contigo a la brevedad por teléfono o correo electrónico.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 px-6 py-2.5 bg-white/5 border border-white/10 text-white rounded-sm hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Enviar otro formulario
                </button>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
                noValidate
              >
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-bold text-gray-300 uppercase tracking-wider">
                    Nombre Completo
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Ej: Marcelo Gallardo"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: "" });
                    }}
                    className={`w-full bg-black/40 border rounded-sm py-3.5 px-4 text-white focus:outline-none text-base transition-colors ${
                      errors.name ? "border-red-500 focus:border-red-500" : "border-white/10 focus:border-accent"
                    }`}
                  />
                  {errors.name && (
                    <div className="text-red-500 text-xs flex items-center gap-1 mt-1">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                    </div>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-bold text-gray-300 uppercase tracking-wider">
                    Correo Electrónico
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="Ej: marcelo@gmail.com"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: "" });
                    }}
                    className={`w-full bg-black/40 border rounded-sm py-3.5 px-4 text-white focus:outline-none text-base transition-colors ${
                      errors.email ? "border-red-500 focus:border-red-500" : "border-white/10 focus:border-accent"
                    }`}
                  />
                  {errors.email && (
                    <div className="text-red-500 text-xs flex items-center gap-1 mt-1">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
                    </div>
                  )}
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-sm font-bold text-gray-300 uppercase tracking-wider">
                    Teléfono Móvil
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="Ej: +5491112345678"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({ ...formData, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: "" });
                    }}
                    className={`w-full bg-black/40 border rounded-sm py-3.5 px-4 text-white focus:outline-none text-base transition-colors ${
                      errors.phone ? "border-red-500 focus:border-red-500" : "border-white/10 focus:border-accent"
                    }`}
                  />
                  {errors.phone && (
                    <div className="text-red-500 text-xs flex items-center gap-1 mt-1">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.phone}
                    </div>
                  )}
                </div>

                {/* Objective */}
                <div className="space-y-2">
                  <label htmlFor="objective" className="block text-sm font-bold text-gray-300 uppercase tracking-wider">
                    Objetivo Principal
                  </label>
                  <select
                    id="objective"
                    value={formData.objective}
                    onChange={(e) => {
                      setFormData({ ...formData, objective: e.target.value });
                      if (errors.objective) setErrors({ ...errors, objective: "" });
                    }}
                    className={`w-full bg-black/40 border rounded-sm py-3.5 px-4 text-white focus:outline-none text-base transition-colors appearance-none cursor-pointer ${
                      errors.objective ? "border-red-500 focus:border-red-500" : "border-white/10 focus:border-accent"
                    }`}
                  >
                    <option value="" disabled className="bg-zinc-900">
                      Seleccionar una opción
                    </option>
                    <option value="ganancia_muscular" className="bg-zinc-900">
                      Ganancia de masa muscular
                    </option>
                    <option value="perdida_peso" className="bg-zinc-900">
                      Pérdida de peso / Definición
                    </option>
                    <option value="resistencia" className="bg-zinc-900">
                      Acondicionamiento físico / Salud
                    </option>
                    <option value="fuerza" className="bg-zinc-900">
                      Fuerza / Rendimiento deportivo
                    </option>
                  </select>
                  {errors.objective && (
                    <div className="text-red-500 text-xs flex items-center gap-1 mt-1">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.objective}
                    </div>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-accent hover:bg-accent-hover disabled:bg-red-800 text-white py-4 font-bold rounded-sm transition-all transform active:scale-98 flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(229,9,20,0.3)] cursor-pointer"
                >
                  {status === "loading" ? (
                    <>Procesando...</>
                  ) : (
                    <>
                      <Send className="h-4.5 w-4.5" /> Solicitar Información
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
