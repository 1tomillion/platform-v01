import React from "react";
import { motion } from "framer-motion";
import { X, Check, DollarSign, Users, Layers, RefreshCw, Compass, HelpCircle, Ban, BookOpen, Headphones, TrendingUp, LayoutGrid, Sparkles } from "lucide-react";

const problems = [
  { icon: DollarSign, text: "Cursos caros (50–200$ cada uno)" },
  { icon: Users, text: "Mentorías inaccesibles" },
  { icon: Layers, text: "Plataformas que solo venden 1 curso" },
  { icon: RefreshCw, text: "Contenido repetido" },
  { icon: Compass, text: "Sin estructura" },
  { icon: HelpCircle, text: "Sin guía" },
  { icon: Ban, text: "Sin dinero = sin aprendizaje" },
];

const solutions = [
  { icon: Sparkles, text: "+100 cursos premium" },
  { icon: BookOpen, text: "Libros incluidos" },
  { icon: Headphones, text: "Soporte 24/7" },
  { icon: TrendingUp, text: "Métodos para ganar dinero desde cero" },
  { icon: DollarSign, text: "Plataforma completa, un solo precio" },
  { icon: LayoutGrid, text: "Aprendizaje organizado" },
];

export default function ProblemsSection() {
  return (
    <section className="relative bg-[#030303] py-20 sm:py-28 lg:py-32 overflow-hidden">
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-center mb-14 sm:mb-18 lg:mb-20"
        >
          <span className="inline-block text-[#D4AF37] text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            El problema del mercado
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Lo que otros hacen mal.
            <span className="block mt-2 text-[#666666]">Lo que nosotros hacemos bien.</span>
          </h2>
        </motion.div>

        {/* Two Columns */}
        <div className="grid lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-10">
          {/* Problems Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="bg-[#0A0A0A] rounded-2xl sm:rounded-3xl border border-[#1a1a1a] p-5 sm:p-8 lg:p-10 hover:border-[#252525] transition-colors duration-300">
              <div className="flex items-center gap-3 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                  <X className="w-5 h-5 sm:w-6 sm:h-6 text-red-400" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Los problemas reales</h3>
              </div>
              
              <div className="space-y-4">
                {problems.map((problem, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.25, delay: index * 0.03 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center group-hover:bg-red-500/10 group-hover:border-red-500/20 transition-all duration-200">
                      <problem.icon className="w-5 h-5 text-[#888888] group-hover:text-red-400 transition-colors duration-200" />
                    </div>
                    <span className="text-[#CCCCCC] text-sm sm:text-base">{problem.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Solutions Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
            className="relative"
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/10 to-[#D4AF37]/5 rounded-2xl sm:rounded-3xl blur-2xl opacity-60" />
            
            <div className="relative bg-[#0A0A0A] rounded-2xl sm:rounded-3xl border border-[#D4AF37]/20 p-5 sm:p-8 lg:p-10 hover:border-[#D4AF37]/35 transition-colors duration-300">
              <div className="flex items-center gap-3 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/25 flex items-center justify-center">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#D4AF37]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Nuestra solución</h3>
              </div>
              
              <div className="space-y-4">
                {solutions.map((solution, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.25, delay: index * 0.03 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-all duration-200">
                      <solution.icon className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <span className="text-white text-sm sm:text-base font-medium">{solution.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}