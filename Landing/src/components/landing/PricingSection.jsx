import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Sparkles, ArrowRight, Zap } from "lucide-react";

const features = [
  "+100 cursos premium",
  "Biblioteca de libros completa",
  "Soporte 24/7",
  "Métodos para generar ingresos",
  "Actualizaciones constantes",
  "Acceso ilimitado de por vida",
];

export default function PricingSection() {
  return (
    <section className="relative bg-[#030303] py-20 sm:py-28 lg:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/10 rounded-full blur-[200px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#D4AF37]/8 rounded-full blur-[150px]" />
      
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
            Precio especial
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Invierte en ti.
          </h2>
        </motion.div>

        {/* Pricing Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Animated Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37] via-[#E7D3A5] to-[#D4AF37] rounded-2xl sm:rounded-3xl blur-2xl opacity-20 animate-pulse" />
          
          {/* Card */}
          <div className="relative bg-[#0A0A0A] rounded-2xl sm:rounded-3xl border border-[#D4AF37]/30 overflow-hidden">
            {/* Header */}
            <div className="relative p-6 sm:p-10 lg:p-12 border-b border-white/[0.06]">
              {/* Badge */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
                <div className="flex items-center gap-1.5 bg-[#D4AF37]/15 border border-[#D4AF37]/30 rounded-full px-3 sm:px-4 py-1.5 sm:py-2">
                  <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37]" />
                  <span className="text-[#D4AF37] text-[10px] sm:text-sm font-semibold">Oferta limitada</span>
                </div>
              </div>
              
              <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-[#D4AF37] mb-4" />
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">Acceso Total</h3>
              <p className="text-[#999999] text-base sm:text-lg">Todo lo que necesitas para transformar tu vida.</p>
              
              {/* Price Display */}
              <div className="mt-6 flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-bold text-white/40 line-through decoration-red-400/70 decoration-2">79,99€</span>
                <span className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#E7D3A5] bg-clip-text text-transparent">49,99€</span>
                <span className="text-[#D4AF37] text-sm sm:text-base font-semibold">Ahora</span>
              </div>
            </div>
            
            {/* Features */}
            <div className="p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-8 sm:mb-10">
                {features.map((feature, index) => (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.25, delay: index * 0.03 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 sm:w-4 sm:h-4 text-[#D4AF37]" />
                    </div>
                    <span className="text-[#E0E0E0] text-sm sm:text-base">{feature}</span>
                  </motion.div>
                ))}
              </div>
              
              {/* CTA */}
              <Button 
                size="lg" 
                className="group w-full bg-gradient-to-r from-[#D4AF37] to-[#B49551] hover:from-[#E7D3A5] hover:to-[#D4AF37] text-black font-bold px-8 py-6 sm:py-8 text-lg sm:text-xl rounded-xl sm:rounded-2xl shadow-[0_0_60px_rgba(212,175,55,0.4)] hover:shadow-[0_0_80px_rgba(212,175,55,0.5)] transition-all duration-300"
              >
                Obtener acceso por 49,99€
                <ArrowRight className="ml-3 w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
              
              <p className="text-center text-[#666666] text-xs sm:text-sm mt-5 sm:mt-6">
                Pago único • Acceso inmediato • Sin suscripciones
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}