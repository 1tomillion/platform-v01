import React from "react";
import { Instagram, Twitter, Youtube, Mail } from "lucide-react";

export default function FooterSection() {
  return (
    <footer className="relative bg-[#030303] border-t border-white/[0.06] py-14 sm:py-18">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-10 sm:mb-14">
          {/* Brand */}
          <div className="col-span-2">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">(nombre de la plataforma)</h3>
            <p className="text-[#888888] max-w-md leading-relaxed text-sm sm:text-base">
              La plataforma de aprendizaje #1. +100 cursos, libros incluidos, soporte 24/7 y métodos para generar ingresos.
            </p>
          </div>
          
          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm sm:text-base">Legal</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-[#888888] hover:text-[#D4AF37] transition-colors duration-200 text-sm sm:text-base">
                  Términos y condiciones
                </a>
              </li>
              <li>
                <a href="#" className="text-[#888888] hover:text-[#D4AF37] transition-colors duration-200 text-sm sm:text-base">
                  Política de privacidad
                </a>
              </li>
              <li>
                <a href="#" className="text-[#888888] hover:text-[#D4AF37] transition-colors duration-200 text-sm sm:text-base">
                  Cookies
                </a>
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm sm:text-base">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-[#888888] text-sm sm:text-base">
                <Mail className="w-4 h-4" />
                contacto@plataforma.com
              </li>
            </ul>
            
            {/* Social */}
            <div className="flex gap-3 mt-5">
              <a href="#" className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-[#888888] hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 hover:border-[#D4AF37]/30 transition-all duration-200">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-[#888888] hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 hover:border-[#D4AF37]/30 transition-all duration-200">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-[#888888] hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 hover:border-[#D4AF37]/30 transition-all duration-200">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="pt-8 border-t border-white/[0.06] text-center">
          <p className="text-[#666666] text-xs sm:text-sm">
            © {new Date().getFullYear()} (nombre de la plataforma). Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}