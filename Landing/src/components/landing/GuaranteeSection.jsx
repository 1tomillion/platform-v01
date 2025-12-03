import React from "react";
import { motion } from "framer-motion";
import { Shield, Zap, Headphones, Lock } from "lucide-react";

const guarantees = [
  { icon: Shield, title: "Pagos seguros con Stripe" },
  { icon: Zap, title: "Acceso inmediato" },
  { icon: Headphones, title: "Soporte permanente" },
  { icon: Lock, title: "Sin pagos ocultos" },
];

export default function GuaranteeSection() {
  return (
    <section className="relative bg-[#050505] py-14 sm:py-18 lg:py-20 overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8">
          {guarantees.map((guarantee, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left group"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center flex-shrink-0 group-hover:border-[#D4AF37]/30 transition-colors duration-200">
                <guarantee.icon className="w-5 h-5 text-[#888888] group-hover:text-[#D4AF37] transition-colors duration-200" />
              </div>
              <span className="text-[#999999] font-medium text-xs sm:text-sm leading-tight">{guarantee.title}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}