import React from "react";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

const books = [
  { title: "Padre Rico, Padre Pobre", author: "Robert Kiyosaki", color: "from-[#D4AF37] to-[#8B6914]" },
  { title: "El Arte de la Guerra", author: "Sun Tzu", color: "from-[#B49551] to-[#6B5A30]" },
  { title: "Piense y Hágase Rico", author: "Napoleon Hill", color: "from-[#E7D3A5] to-[#B49551]" },
  { title: "Los 7 Hábitos", author: "Stephen Covey", color: "from-[#D4AF37] to-[#8B7355]" },
  { title: "Atomic Habits", author: "James Clear", color: "from-[#C9A227] to-[#8B6914]" },
  { title: "El Monje que Vendió su Ferrari", author: "Robin Sharma", color: "from-[#B49551] to-[#D4AF37]" },
];

export default function BooksSection() {
  return (
    <section className="relative bg-[#050505] py-20 sm:py-28 lg:py-32 overflow-hidden">
      {/* Gradient Orb */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/8 rounded-full blur-[180px]" />
      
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
            Biblioteca incluida
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Biblioteca completa incluida.
          </h2>
          <p className="text-[#999999] text-base sm:text-lg mt-4 max-w-2xl mx-auto">
            Accede a los libros más influyentes del mundo sin costo adicional.
          </p>
        </motion.div>

        {/* Books Grid */}
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-6">
          {books.map((book, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, rotateY: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
              className="group"
            >
              <div className="relative perspective-1000">
                {/* Book Shadow */}
                <div className="absolute inset-0 bg-black/60 rounded-lg blur-xl transform translate-y-4 group-hover:translate-y-6 group-hover:blur-2xl transition-all duration-300" />
                
                {/* Book */}
                <div className={`relative aspect-[3/4] bg-gradient-to-br ${book.color} rounded-md sm:rounded-lg shadow-2xl transform group-hover:-translate-y-3 group-hover:rotate-2 transition-all duration-300 cursor-pointer overflow-hidden`}>
                  {/* Spine Effect */}
                  <div className="absolute left-0 top-0 bottom-0 w-2 sm:w-3 bg-black/25" />
                  
                  {/* Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Content */}
                  <div className="absolute inset-0 p-2 sm:p-4 flex flex-col justify-between">
                    <BookOpen className="w-4 h-4 sm:w-7 sm:h-7 text-white/40" />
                    <div>
                      <h4 className="text-white font-bold text-[8px] sm:text-xs leading-tight mb-0.5 sm:mb-1 line-clamp-2">{book.title}</h4>
                      <p className="text-white/70 text-[7px] sm:text-[10px] line-clamp-1">{book.author}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}