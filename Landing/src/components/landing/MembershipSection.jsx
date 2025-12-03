import React from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

const features = [
  "+100 cursos premium",
  "Libros exclusivos",
  "Asesoría 24/7",
  "Métodos para ganar dinero",
  "Actualizaciones mensuales",
  "Nuevos cursos cada mes",
  "Próximamente: invitar y ganar",
  "Acceso ilimitado",
];

export default function MembershipSection() {
  return (
    <section className="relative bg-[#030303] py-20 sm:py-28 lg:py-32 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#030303] to-[#030303]" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-[#D4AF37] text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            Tu membresía incluye
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Todo esto es tuyo.
          </h2>
        </motion.div>

        {/* Features Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative"
        >
          {/* Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/15 via-[#E7D3A5]/10 to-[#D4AF37]/15 rounded-2xl sm:rounded-3xl blur-3xl" />
          
          <div className="relative bg-[#0A0A0A] rounded-2xl sm:rounded-3xl border border-[#1a1a1a] p-6 sm:p-10 lg:p-12">
            {/* Sparkle */}
            <div className="absolute top-5 right-5 sm:top-8 sm:right-8">
              <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-[#D4AF37]/50" />
            </div>
            
            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.25, delay: index * 0.03 }}
                  className="flex items-center gap-3 sm:gap-4 group"
                >
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/25 flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF37]/25 transition-colors duration-200">
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
                  </div>
                  <span className="text-[#E0E0E0] text-sm sm:text-base lg:text-lg">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}