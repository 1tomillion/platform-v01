import React from "react";
import { motion } from "framer-motion";
import { CreditCard, Mail, LogIn, PlayCircle } from "lucide-react";

const steps = [
  { icon: CreditCard, step: "01", title: "Compra acceso", description: "Pago seguro." },
  { icon: Mail, step: "02", title: "Recibe tu contraseña", description: "Al instante." },
  { icon: LogIn, step: "03", title: "Inicia sesión", description: "Fácil y rápido." },
  { icon: PlayCircle, step: "04", title: "Accede a todo", description: "+100 cursos." },
];

export default function HowItWorksSection() {
  return (
    <section className="relative bg-[#050505] py-20 sm:py-28 lg:py-32 overflow-hidden">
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
            Cómo funciona
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Simple. Rápido. Efectivo.
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.06, ease: "easeOut" }}
              className="relative text-center group"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-[2px] bg-gradient-to-r from-[#D4AF37]/30 to-transparent" />
              )}
              
              {/* Icon */}
              <div className="relative inline-flex mb-4 sm:mb-6">
                <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-2xl bg-[#0A0A0A] border border-[#1a1a1a] flex items-center justify-center group-hover:border-[#D4AF37]/40 group-hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-200">
                  <step.icon className="w-7 h-7 sm:w-10 sm:h-10 text-white group-hover:text-[#D4AF37] transition-colors duration-200" />
                </div>
                {/* Step Number */}
                <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 w-6 h-6 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B49551] flex items-center justify-center text-black text-[10px] sm:text-sm font-bold shadow-[0_0_20px_rgba(212,175,55,0.5)]">
                  {step.step}
                </div>
              </div>
              
              {/* Content */}
              <h3 className="text-sm sm:text-lg lg:text-xl font-bold text-white mb-1 sm:mb-2">{step.title}</h3>
              <p className="text-[#888888] text-xs sm:text-sm">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}