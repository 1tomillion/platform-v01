import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Headphones, TrendingUp } from "lucide-react";

const benefits = [
  {
    icon: GraduationCap,
    title: "+100 cursos premium",
    description: "Acceso ilimitado a más de 100 cursos de alta calidad.",
    gradient: "from-[#D4AF37] to-[#B49551]",
    glow: "rgba(212, 175, 55, 0.4)",
  },
  {
    icon: BookOpen,
    title: "Libros exclusivos incluidos",
    description: "Biblioteca completa con los mejores libros.",
    gradient: "from-[#E7D3A5] to-[#D4AF37]",
    glow: "rgba(231, 211, 165, 0.4)",
  },
  {
    icon: Headphones,
    title: "Asesoría 24/7",
    description: "Soporte permanente para resolver tus dudas.",
    gradient: "from-[#D4AF37] to-[#8B7355]",
    glow: "rgba(212, 175, 55, 0.4)",
  },
  {
    icon: TrendingUp,
    title: "Métodos reales para generar dinero",
    description: "Estrategias probadas para generar ingresos.",
    gradient: "from-[#B49551] to-[#D4AF37]",
    glow: "rgba(180, 149, 81, 0.4)",
  },
];

export default function BenefitsSection() {
  return (
    <section className="relative bg-[#050505] py-20 sm:py-28 lg:py-32 overflow-hidden">
      {/* Gradient Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[180px]" />
      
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
            Beneficios principales
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Todo lo que necesitas.
            <span className="block mt-2 text-[#666666]">En un solo lugar.</span>
          </h2>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.05, ease: "easeOut" }}
              className="group relative"
            >
              {/* Hover Glow */}
              <div 
                className="absolute inset-0 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ backgroundColor: benefit.glow, transform: 'scale(0.9)' }}
              />
              
              <div className="relative bg-[#0A0A0A] hover:bg-[#0D0D0D] rounded-2xl border border-[#1a1a1a] hover:border-[#252525] p-6 sm:p-8 lg:p-10 transition-all duration-300">
                {/* Icon */}
                <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${benefit.gradient} p-[1px] mb-5 sm:mb-6 group-hover:scale-105 transition-transform duration-300`}>
                  <div className="w-full h-full bg-[#0A0A0A] rounded-2xl flex items-center justify-center">
                    <benefit.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">{benefit.title}</h3>
                <p className="text-[#999999] text-sm sm:text-base leading-relaxed">{benefit.description}</p>

                {/* Decorative Line */}
                <div className={`absolute bottom-0 left-6 right-6 sm:left-8 sm:right-8 h-[2px] bg-gradient-to-r ${benefit.gradient} opacity-0 group-hover:opacity-40 transition-opacity duration-300`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}