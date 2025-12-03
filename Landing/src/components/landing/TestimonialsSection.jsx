import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const videoTestimonials = [
  { id: 1, name: "Carlos M.", role: "Emprendedor", thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=360&h=640&fit=crop" },
  { id: 2, name: "Laura G.", role: "Marketing", thumbnail: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=360&h=640&fit=crop" },
  { id: 3, name: "Miguel S.", role: "Developer", thumbnail: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=360&h=640&fit=crop" },
  { id: 4, name: "Ana R.", role: "Diseñadora", thumbnail: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=360&h=640&fit=crop" },
  { id: 5, name: "Pedro L.", role: "Freelancer", thumbnail: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=360&h=640&fit=crop" },
];

const textTestimonials = [
  { quote: "Por fin puedo aprender sin arruinarme. Esta plataforma cambió mi vida.", name: "Andrea", role: "Diseñadora" },
  { quote: "El soporte 24/7 es brutal. Siempre hay alguien para ayudarte.", name: "Julián", role: "Freelancer" },
  { quote: "Esta plataforma vale 10 veces su precio. Increíble valor.", name: "Marcos", role: "Emprendedor" },
];

function VideoCard({ video, isActive }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-[260px] h-[462px] sm:w-[300px] sm:h-[533px] lg:w-[320px] lg:h-[569px] flex-shrink-0"
    >
      {/* Outer Glow */}
      <motion.div 
        animate={{ opacity: isHovered ? 1 : 0.6 }}
        className="absolute -inset-[2px] rounded-[28px] sm:rounded-[32px] bg-gradient-to-br from-[#D4AF37]/50 via-[#E7D3A5]/30 to-[#D4AF37]/50 blur-sm"
      />
      
      {/* Glass Frame */}
      <div className="absolute inset-0 rounded-[24px] sm:rounded-[28px] bg-gradient-to-br from-[#D4AF37]/20 via-[#1a1a1a] to-[#D4AF37]/10 border-2 border-[#D4AF37]/50">
        <div className="absolute inset-[1px] rounded-[23px] sm:rounded-[27px] bg-gradient-to-br from-white/[0.05] via-transparent to-transparent" />
      </div>
      
      {/* Video Content */}
      <div className="relative h-full w-full p-[6px] sm:p-2">
        <div className="relative h-full w-full rounded-[20px] sm:rounded-[24px] overflow-hidden">
          {/* Thumbnail */}
          <motion.img 
            src={video.thumbnail} 
            alt={video.name}
            className="absolute inset-0 w-full h-full object-cover"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          />
          
          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
          
          {/* Shine Effect on Hover */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ x: isHovered ? "100%" : "-100%", opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          />
          
          {/* Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              animate={{ scale: isHovered ? 1.1 : 1 }}
              transition={{ type: "spring", stiffness: 600, damping: 20 }}
              className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center"
            >
              <div className="absolute inset-0 rounded-full bg-[#D4AF37] blur-xl opacity-50" />
              <div className="relative w-full h-full rounded-full bg-gradient-to-br from-[#D4AF37] via-[#E7D3A5] to-[#D4AF37] flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.5)]">
                <Play className="w-7 h-7 sm:w-8 sm:h-8 text-black ml-0.5" fill="black" />
              </div>
            </motion.div>
          </div>

          {/* Info */}
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
            <p className="text-white font-bold text-base sm:text-lg">{video.name}</p>
            <p className="text-white/60 text-sm">{video.role}</p>
          </div>

          {/* Live Indicator */}
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <div className="relative">
              <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-pulse" />
              <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-ping opacity-50" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const startX = useRef(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? videoTestimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === videoTestimonials.length - 1 ? 0 : prev + 1));
  };

  const handleDragEnd = (e, info) => {
    const swipeThreshold = 30;
    const velocity = info.velocity.x;
    
    if (velocity > 300 || info.offset.x > swipeThreshold) handlePrev();
    else if (velocity < -300 || info.offset.x < -swipeThreshold) handleNext();
  };

  return (
    <section className="relative bg-[#050505] py-20 sm:py-28 lg:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4AF37]/[0.03] rounded-full blur-[150px]" />
      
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
            Testimonios
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Lo que dicen nuestros
            <span className="block mt-2 text-[#666666]">estudiantes.</span>
          </h2>
        </motion.div>

        {/* Premium Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative mb-12 sm:mb-16"
        >
          {/* Carousel Container */}
          <div className="relative flex items-center justify-center py-8">
            {/* Navigation Buttons */}
            <motion.button 
              onClick={handlePrev}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="absolute left-2 sm:left-8 lg:left-20 z-30 w-12 h-12 sm:w-14 sm:h-14 rounded-full backdrop-blur-xl bg-[#0A0A0A]/80 border border-[#D4AF37]/30 text-white hover:border-[#D4AF37]/60 hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] flex items-center justify-center transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.button>
            
            <motion.button 
              onClick={handleNext}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="absolute right-2 sm:right-8 lg:right-20 z-30 w-12 h-12 sm:w-14 sm:h-14 rounded-full backdrop-blur-xl bg-[#0A0A0A]/80 border border-[#D4AF37]/30 text-white hover:border-[#D4AF37]/60 hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] flex items-center justify-center transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.button>

            {/* Single Centered Card with AnimatePresence */}
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.1}
              dragTransition={{ bounceStiffness: 300, bounceDamping: 30 }}
              onDragEnd={handleDragEnd}
              className="flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y"
            >
              <AnimatePresence mode="popLayout">
                <VideoCard
                  key={videoTestimonials[activeIndex].id}
                  video={videoTestimonials[activeIndex]}
                  isActive={true}
                />
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Premium Dots Indicator */}
          <div className="flex justify-center items-center gap-2 sm:gap-3 mt-6">
            {videoTestimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveIndex(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className="relative p-1"
              >
                <motion.div
                  animate={{
                    width: index === activeIndex ? 32 : 8,
                    backgroundColor: index === activeIndex ? '#D4AF37' : 'rgba(255,255,255,0.2)',
                  }}
                  transition={{ type: "spring", stiffness: 600, damping: 25 }}
                  className="h-2 rounded-full"
                />
                {index === activeIndex && (
                  <motion.div
                    layoutId="activeDot"
                    className="absolute inset-0 rounded-full bg-[#D4AF37]/30 blur-sm"
                    transition={{ type: "spring", stiffness: 600, damping: 25 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Text Testimonials */}
        <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
          {textTestimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.05, ease: "easeOut" }}
            >
              <div className="relative bg-[#0A0A0A] rounded-xl sm:rounded-2xl p-5 sm:p-7 border border-[#1a1a1a] hover:border-[#D4AF37]/20 transition-all duration-200 h-full group">
                {/* Quote Icon */}
                <Quote className="w-6 h-6 sm:w-10 sm:h-10 text-[#D4AF37]/30 mb-4 sm:mb-6 group-hover:text-[#D4AF37]/50 transition-colors duration-200" />
                
                {/* Quote */}
                <p className="text-[#E0E0E0] text-sm sm:text-base lg:text-lg leading-relaxed mb-5 sm:mb-6">
                  "{testimonial.quote}"
                </p>
                
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B49551]" />
                  <div>
                    <p className="text-white font-semibold text-sm sm:text-base">{testimonial.name}</p>
                    <p className="text-[#888888] text-xs sm:text-sm">{testimonial.role}</p>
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