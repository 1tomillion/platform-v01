import React from "react";
import { motion } from "framer-motion";
import { DollarSign, Layers, Headphones, TrendingUp, RefreshCw, Award } from "lucide-react";

const reasons = [
  { icon: DollarSign, title: "Más económica y completa", description: "El mejor precio del mercado.", color: "#D4AF37" },
  { icon: Layers, title: "+100 cursos por el precio de uno", description: "Acceso ilimitado a toda la biblioteca.", color: "#E7D3A5" },
  { icon: Headphones, title: "Soporte 24/7", description: "Estamos contigo siempre.", color: "#D4AF37" },
  { icon: TrendingUp, title: "Métodos para generar ingresos", description: "Estrategias reales para monetizar.", color: "#B49551" },
  { icon: RefreshCw, title: "Actualizaciones constantes", description: "Nuevo contenido cada semana.", color: "#D4AF37" },
  { icon: Award, title: "Calidad premium", description: "Solo el mejor contenido.", color: "#E7D3A5" },
];

export default function WhyUsSection() {
  return (
    <section className="relative bg-[#030303] py-20 sm:py-28 lg:py-32 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#D4AF37]/5 rounded-full blur-[200px]" />
      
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
            Por qué elegirnos
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Somos la plataforma
            <span className="bg-gradient-to-r from-[#D4AF37] to-[#E7D3A5] bg-clip-text text-transparent"> #1</span>
          </h2>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.04, ease: "easeOut" }}
              className="group relative"
            >
              <div 
                className="relative bg-[#0A0A0A] hover:bg-[#0D0D0D] rounded-xl sm:rounded-2xl border border-[#1a1a1a] p-4 sm:p-6 lg:p-8 transition-all duration-200 h-full"
                onMouseEnter={(e) => e.currentTarget.style.borderColor = reason.color + '40'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = '#1a1a1a'}
              >
                {/* Icon */}
                <div 
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-all duration-200"
                >
                  <reason.icon 
                    className="w-5 h-5 sm:w-6 sm:h-6 transition-colors duration-200" 
                    style={{ color: reason.color }}
                  />
                </div>

                {/* Content */}
                <h3 className="text-sm sm:text-lg lg:text-xl font-bold text-white mb-1 sm:mb-2 leading-tight">{reason.title}</h3>
                <p className="text-[#888888] text-xs sm:text-sm">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}