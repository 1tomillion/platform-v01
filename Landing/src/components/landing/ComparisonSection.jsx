import React from "react";
import { motion } from "framer-motion";
import { X, Check, Sparkles } from "lucide-react";

const otherPlatforms = [
  "Precio por curso: 100€–200€",
  "No incluyen libros",
  "No incluyen asesoría 24/7",
  "No incluyen métodos para ganar dinero",
  "Acceso limitado",
  "Poca actualización",
];

const myPlatform = [
  "+100 cursos premium",
  "Libros incluidos",
  "Asesoría 24/7",
  "Métodos reales para ganar dinero",
  "Acceso ilimitado",
  "Actualizaciones mensuales",
];

export default function ComparisonSection() {
  return (
    <section className="relative bg-[#030303] py-20 sm:py-28 lg:py-32 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[200px]" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-[#D4AF37] text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            Comparativa
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            ¿Por qué somos diferentes?
          </h2>
        </motion.div>

        {/* Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-12 sm:mb-16">
          {/* Other Platforms */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="bg-[#0A0A0A] rounded-2xl sm:rounded-3xl border border-[#1a1a1a] p-6 sm:p-8 lg:p-10 h-full">
              <div className="flex items-center gap-3 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <X className="w-5 h-5 sm:w-6 sm:h-6 text-red-400" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white/70">Otras plataformas</h3>
              </div>
              
              <div className="space-y-4">
                {otherPlatforms.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.25, delay: index * 0.04 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-red-500/20 transition-colors duration-200">
                      <X className="w-4 h-4 text-red-400" />
                    </div>
                    <span className="text-[#888888] text-sm sm:text-base">{item}</span>
                  </motion.div>
                ))}
              </div>

              {/* Price Tag */}
              <div className="mt-8 pt-6 border-t border-white/[0.06]">
                <p className="text-[#666666] text-sm mb-2">Precio típico:</p>
                <p className="text-2xl sm:text-3xl font-bold text-white/50">200€–500€</p>
                <p className="text-[#666666] text-xs mt-1">por varios cursos</p>
              </div>
            </div>
          </motion.div>

          {/* My Platform */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
            className="relative"
          >
            {/* Premium Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/15 to-[#D4AF37]/5 rounded-2xl sm:rounded-3xl blur-2xl" />
            
            <div className="relative bg-[#0A0A0A] rounded-2xl sm:rounded-3xl border-2 border-[#D4AF37]/40 p-6 sm:p-8 lg:p-10 h-full shadow-[0_0_60px_rgba(212,175,55,0.15)]">
              {/* Best Choice Badge */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <div className="flex items-center gap-1.5 bg-gradient-to-r from-[#D4AF37] to-[#B49551] rounded-full px-4 py-1.5 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                  <Sparkles className="w-3.5 h-3.5 text-black" />
                  <span className="text-black text-xs font-bold">MEJOR OPCIÓN</span>
                </div>
              </div>

              <div className="flex items-center gap-3 mb-6 sm:mb-8 mt-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#D4AF37]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Nuestra plataforma</h3>
              </div>
              
              <div className="space-y-4">
                {myPlatform.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.25, delay: index * 0.04 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/25 flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF37]/25 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all duration-200">
                      <Check className="w-4 h-4 text-[#D4AF37]" />
                    </div>
                    <span className="text-white text-sm sm:text-base font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>

              {/* Price Tag */}
              <div className="mt-8 pt-6 border-t border-[#D4AF37]/20">
                <p className="text-[#D4AF37] text-sm mb-2 font-medium">Precio único:</p>
                <p className="text-3xl sm:text-4xl font-bold text-white">49,99€</p>
                <p className="text-[#D4AF37]/70 text-xs mt-1">por TODO el contenido</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Comparison Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="relative"
        >
          <div className="bg-[#0A0A0A] rounded-2xl border border-[#1a1a1a] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 lg:gap-16">
              {/* Other */}
              <div className="text-center">
                <p className="text-[#666666] text-xs sm:text-sm mb-1">Otras plataformas</p>
                <p className="text-xl sm:text-2xl font-bold text-white/40 line-through decoration-red-400/60">200€–500€</p>
              </div>
              
              {/* Divider */}
              <div className="hidden sm:block w-px h-12 bg-white/10" />
              <div className="sm:hidden w-16 h-px bg-white/10" />
              
              {/* VS */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center">
                <span className="text-[#D4AF37] text-xs sm:text-sm font-bold">VS</span>
              </div>
              
              {/* Divider */}
              <div className="hidden sm:block w-px h-12 bg-white/10" />
              <div className="sm:hidden w-16 h-px bg-white/10" />
              
              {/* Ours */}
              <div className="text-center">
                <p className="text-[#D4AF37] text-xs sm:text-sm mb-1 font-medium">Nuestra plataforma</p>
                <p className="text-2xl sm:text-3xl font-bold text-white">49,99€</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}