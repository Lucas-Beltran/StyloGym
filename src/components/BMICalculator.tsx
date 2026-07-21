"use client";

import { useState } from "react";
import { Calculator, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";

export default function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const [category, setCategory] = useState("");
  const [recommendation, setRecommendation] = useState("");

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100; // Convert cm to meters

    if (!w || !h || w <= 0 || h <= 0) return;

    const bmi = w / (h * h);
    const bmiFixed = Math.round(bmi * 10) / 10;
    setResult(bmiFixed);

    // Categories & Recommendations
    if (bmiFixed < 18.5) {
      setCategory("Bajo Peso");
      setRecommendation(
        "Te recomendamos un plan hipercalórico de musculación enfocado en ganancia muscular y superávit nutricional controlado."
      );
    } else if (bmiFixed >= 18.5 && bmiFixed < 25) {
      setCategory("Peso Normal");
      setRecommendation(
        "¡Excelente estado! Te recomendamos un plan híbrido de fuerza y acondicionamiento para mantener el porcentaje de grasa y tonificar."
      );
    } else if (bmiFixed >= 25 && bmiFixed < 30) {
      setCategory("Sobrepeso");
      setRecommendation(
        "Te sugerimos complementar rutinas de fuerza con HIIT y déficit calórico moderado para quemar grasa preservando masa muscular."
      );
    } else {
      setCategory("Obesidad");
      setRecommendation(
        "Te sugerimos comenzar con entrenamiento aeróbico de bajo impacto, fortalecimiento muscular guiado y un plan nutricional estricto."
      );
    }
  };

  const resetForm = () => {
    setWeight("");
    setHeight("");
    setResult(null);
    setCategory("");
    setRecommendation("");
  };

  return (
    <section id="imc" className="py-20 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4">
            CALCULADORA <span className="text-accent">IMC</span>
          </h2>
          <div className="h-1.5 w-24 bg-accent mx-auto mb-4" />
          <p className="text-gray-400 text-base md:text-lg">
            Calcula tu Índice de Masa Corporal al instante y recibe una recomendación de entrenamiento inmediata.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          {/* Form Column */}
          <div className="lg:col-span-6 bg-card-bg border border-card-border p-8 rounded-lg flex flex-col justify-center">
            <form onSubmit={calculateBMI} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="weight" className="block text-sm font-bold text-gray-300 uppercase tracking-wider">
                  Peso (kg)
                </label>
                <input
                  id="weight"
                  type="number"
                  required
                  placeholder="Ej: 75"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-sm py-3.5 px-4 text-white focus:outline-none focus:border-accent text-base transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="height" className="block text-sm font-bold text-gray-300 uppercase tracking-wider">
                  Altura (cm)
                </label>
                <input
                  id="height"
                  type="number"
                  required
                  placeholder="Ej: 175"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-sm py-3.5 px-4 text-white focus:outline-none focus:border-accent text-base transition-colors"
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-accent hover:bg-accent-hover text-white py-3.5 font-bold rounded-sm transition-all transform active:scale-98 flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(229,9,20,0.3)] cursor-pointer"
                >
                  <Calculator className="h-5 w-5" /> Calcular
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="p-3.5 bg-white/5 border border-white/10 text-gray-400 hover:text-white rounded-sm transition-colors cursor-pointer"
                  aria-label="Restablecer"
                >
                  <RotateCcw className="h-5 w-5" />
                </button>
              </div>
            </form>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-6 flex items-stretch">
            <div className="w-full bg-card-bg border border-card-border p-8 rounded-lg flex flex-col justify-center items-center text-center relative overflow-hidden">
              {result === null ? (
                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-full inline-block">
                    <Calculator className="h-12 w-12 text-accent/50" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Resultados del Cálculo</h3>
                  <p className="text-gray-400 text-sm max-w-sm">
                    Introduce tu peso y altura en la calculadora para conocer tu IMC y obtener recomendaciones exclusivas de entrenamiento.
                  </p>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6"
                >
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
                      Tu Índice de Masa Corporal
                    </span>
                    <div className="text-6xl font-black text-white mt-2">
                      {result}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
                      Clasificación
                    </span>
                    <div
                      className={`text-2xl font-black uppercase mt-1 ${
                        category === "Peso Normal"
                          ? "text-green-500"
                          : category === "Bajo Peso"
                          ? "text-yellow-500"
                          : category === "Sobrepeso"
                          ? "text-orange-500"
                          : "text-red-500"
                      }`}
                    >
                      {category}
                    </div>
                  </div>

                  <div className="h-px bg-white/10" />

                  <div className="space-y-2 px-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400 block">
                      Recomendación POWER
                    </span>
                    <p className="text-gray-300 text-sm leading-relaxed font-light">
                      {recommendation}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
