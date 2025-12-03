import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "¿Qué incluye el acceso completo?",
    answer: "Incluye más de 100 cursos premium, biblioteca completa de libros, asesoría 24/7, métodos para generar ingresos, y todas las actualizaciones futuras sin costo adicional."
  },
  {
    question: "¿Qué pasa después del pago?",
    answer: "Recibirás inmediatamente tus credenciales de acceso por correo electrónico. Podrás ingresar a la plataforma y comenzar a aprender en menos de 5 minutos."
  },
  {
    question: "¿Incluye libros y cursos nuevos?",
    answer: "Sí, tu membresía incluye acceso a todo el contenido nuevo que agreguemos. Cada mes añadimos cursos y libros sin costo extra para ti."
  },
  {
    question: "¿Cómo funciona la asesoría 24/7?",
    answer: "Tendrás acceso a nuestro equipo de soporte y mentores a través de chat en vivo y comunidad privada. Siempre habrá alguien disponible para resolver tus dudas."
  },
  {
    question: "¿Cómo funciona lo de ganar dinero?",
    answer: "Incluimos métodos probados y estrategias reales para monetizar tus conocimientos. Desde freelancing hasta crear tu propio negocio digital, con guías paso a paso."
  },
  {
    question: "¿El acceso es inmediato?",
    answer: "Sí, el acceso es 100% inmediato. Una vez completado el pago, recibirás tus credenciales y podrás acceder a todo el contenido al instante."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="relative bg-[#050505] py-20 sm:py-28 lg:py-32 overflow-hidden">
      {/* Subtle gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[200px]" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-center mb-14 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-6">
            <HelpCircle className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-white/70 text-sm font-medium tracking-wide">Preguntas Frecuentes</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            ¿Tienes dudas?
          </h2>
          <p className="text-white/50 text-base sm:text-lg mt-4 max-w-xl mx-auto">
            Resolvemos las preguntas más comunes sobre la plataforma.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
            >
              <div
                className={`group bg-[#0A0A0A] border rounded-2xl overflow-hidden transition-all duration-200 ${
                  openIndex === index 
                    ? 'border-[#D4AF37]/40 shadow-[0_0_30px_rgba(212,175,55,0.1)]' 
                    : 'border-[#1a1a1a] hover:border-[#2a2a2a]'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left"
                >
                  <span className={`text-base sm:text-lg font-semibold transition-colors duration-200 ${
                    openIndex === index ? 'text-white' : 'text-white/90 group-hover:text-white'
                  }`}>
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    className={`flex-shrink-0 ml-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 ${
                      openIndex === index 
                        ? 'bg-[#D4AF37]/20 text-[#D4AF37]' 
                        : 'bg-white/5 text-white/50 group-hover:bg-white/10'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                    >
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                        <div className="h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent mb-4" />
                        <p className="text-white/60 text-sm sm:text-base leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}