import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play, ArrowRight, Star } from "lucide-react";

const courses = [
  {
    title: "Marketing Digital Avanzado",
    category: "Marketing",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    rating: 4.9,
  },
  {
    title: "Desarrollo Web Full Stack",
    category: "Programación",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop",
    rating: 4.8,
  },
  {
    title: "Trading e Inversiones",
    category: "Finanzas",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=300&fit=crop",
    rating: 4.9,
  },
  {
    title: "Diseño UX/UI Profesional",
    category: "Diseño",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
    rating: 4.7,
  },
  {
    title: "Copywriting Persuasivo",
    category: "Escritura",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=300&fit=crop",
    rating: 4.8,
  },
  {
    title: "Emprendimiento Digital",
    category: "Negocios",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop",
    rating: 4.9,
  },
];

export default function CoursesSection() {
  return (
    <section className="relative bg-[#030303] py-20 sm:py-28 lg:py-32 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-center mb-14 sm:mb-16"
        >
          <span className="inline-block text-[#D4AF37] text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            Cursos destacados
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Aprende de los mejores.
          </h2>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8 mb-12 sm:mb-16">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
              className="group cursor-pointer"
            >
              <div className="relative bg-[#0A0A0A] rounded-xl sm:rounded-2xl overflow-hidden border border-[#1a1a1a] hover:border-[#D4AF37]/40 transition-all duration-300 hover:shadow-[0_0_40px_rgba(212,175,55,0.15)]">
                {/* Image */}
                <div className="relative h-28 sm:h-40 lg:h-52 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-400"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#D4AF37] flex items-center justify-center shadow-[0_0_40px_rgba(212,175,55,0.6)] transform scale-75 group-hover:scale-100 transition-transform duration-200">
                      <Play className="w-5 h-5 sm:w-7 sm:h-7 text-black ml-1" fill="black" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-3 sm:p-5 lg:p-6">
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <span className="text-[#D4AF37] text-[10px] sm:text-xs lg:text-sm font-semibold">{course.category}</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 sm:w-4 sm:h-4 text-[#D4AF37]" fill="#D4AF37" />
                      <span className="text-[#E0E0E0] text-[10px] sm:text-xs lg:text-sm font-medium">{course.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-xs sm:text-base lg:text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors duration-200 line-clamp-2 leading-tight">
                    {course.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="text-center"
        >
          <Button
            size="lg"
            className="group bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-[#D4AF37]/30 text-white font-semibold px-8 py-6 text-base sm:text-lg rounded-xl transition-all duration-200 w-full sm:w-auto"
          >
            Ver todos (+100)
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}