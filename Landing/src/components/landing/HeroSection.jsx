import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Headphones, TrendingUp, ArrowRight, Play } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-[#030303] overflow-hidden flex items-center">
      {/* Ambient Light Effects */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#D4AF37]/12 rounded-full blur-[150px] animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-[#D4AF37]/8 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4AF37]/5 rounded-full blur-[200px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:text-left"
          >
            {/* Badges */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex flex-wrap gap-2 mb-6 sm:mb-8 justify-center lg:justify-start"
            >
              <Badge className="bg-white/[0.03] backdrop-blur-sm border border-white/10 text-[#E0E0E0] px-4 py-2 text-xs sm:text-sm font-medium hover:bg-white/[0.06] transition-all duration-200">
                <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-2 text-[#D4AF37]" />
                Libros incluidos
              </Badge>
              <Badge className="bg-white/[0.03] backdrop-blur-sm border border-white/10 text-[#E0E0E0] px-4 py-2 text-xs sm:text-sm font-medium hover:bg-white/[0.06] transition-all duration-200">
                <Headphones className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-2 text-[#D4AF37]" />
                Soporte 24/7
              </Badge>
              <Badge className="bg-white/[0.03] backdrop-blur-sm border border-white/10 text-[#E0E0E0] px-4 py-2 text-xs sm:text-sm font-medium hover:bg-white/[0.06] transition-all duration-200">
                <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-2 text-[#D4AF37]" />
                Genera ingresos
              </Badge>
            </motion.div>

            {/* Main Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-5 sm:mb-6"
            >
              +100 Cursos TOP
              <span className="block mt-2 bg-gradient-to-r from-[#D4AF37] via-[#E7D3A5] to-[#D4AF37] bg-clip-text text-transparent">
                por el precio de uno.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-[#CCCCCC] font-light mb-8 sm:mb-10 max-w-xl leading-relaxed mx-auto lg:mx-0"
            >
              Libros incluidos, asesoría 24/7 y formas reales de ganar dinero.
            </motion.p>

            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
            >
              <Button 
                size="lg" 
                className="group bg-gradient-to-r from-[#D4AF37] to-[#B49551] hover:from-[#E7D3A5] hover:to-[#D4AF37] text-black font-semibold px-7 sm:px-8 py-6 text-base sm:text-lg rounded-xl shadow-[0_0_50px_rgba(212,175,55,0.35)] hover:shadow-[0_0_70px_rgba(212,175,55,0.5)] transition-all duration-300 w-full sm:w-auto"
              >
                Obtener acceso completo
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="group border-white/15 bg-white/[0.02] backdrop-blur-sm text-white hover:bg-white/[0.06] hover:border-white/25 font-semibold px-7 sm:px-8 py-6 text-base sm:text-lg rounded-xl transition-all duration-200 w-full sm:w-auto"
              >
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                Ver cursos
              </Button>
            </motion.div>
          </motion.div>

          {/* Right - Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/20 to-[#D4AF37]/10 rounded-3xl blur-[60px] transform scale-110" />
              
              {/* Dashboard Card */}
              <div className="relative bg-gradient-to-br from-[#0F0F0F] to-[#080808] rounded-3xl border border-white/[0.08] p-6 shadow-2xl backdrop-blur-sm">
                {/* Top Bar */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                  <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                  <div className="w-3 h-3 rounded-full bg-[#28C840]" />
                </div>
                
                {/* Content Preview */}
                <div className="space-y-4">
                  <div className="h-36 bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 rounded-xl border border-[#D4AF37]/20 flex items-center justify-center group cursor-pointer hover:from-[#D4AF37]/30 transition-all duration-300">
                    <div className="w-16 h-16 rounded-full bg-[#D4AF37]/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                      <Play className="w-7 h-7 text-white ml-1" fill="white" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-20 bg-white/[0.03] rounded-lg border border-white/[0.06] hover:bg-white/[0.05] transition-colors duration-200" />
                    <div className="h-20 bg-white/[0.03] rounded-lg border border-white/[0.06] hover:bg-white/[0.05] transition-colors duration-200" />
                    <div className="h-20 bg-white/[0.03] rounded-lg border border-white/[0.06] hover:bg-white/[0.05] transition-colors duration-200" />
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1 h-3 bg-white/10 rounded-full" />
                    <div className="w-24 h-3 bg-[#D4AF37]/40 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 sm:h-48 bg-gradient-to-t from-[#030303] to-transparent" />
    </section>
  );
}