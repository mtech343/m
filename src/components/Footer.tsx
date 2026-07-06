import { motion } from 'motion/react';
import { Instagram, Facebook, ArrowUp } from 'lucide-react';
import { MagneticWrapper } from './Animations';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-20 px-6 border-t border-white/5 bg-matte-charcoal">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-cyber-red flex items-center justify-center rotate-45">
              <span className="text-white font-black text-lg -rotate-45">M</span>
            </div>
            <span className="font-display font-black text-xl tracking-tighter uppercase">Muscle Build Gym</span>
          </div>
          <p className="text-tech-gray text-xs font-medium tracking-widest uppercase">
            © 2026 Jhelum, Pakistan. All Rights Reserved.
          </p>
        </div>

        <div className="flex gap-8">
          <MagneticWrapper>
            <a href="#" className="text-white hover:text-acid-green transition-colors flex items-center gap-2 group">
              <Instagram className="w-5 h-5" />
              <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline">Instagram</span>
            </a>
          </MagneticWrapper>
          <MagneticWrapper>
            <a href="#" className="text-white hover:text-cyber-red transition-colors flex items-center gap-2 group">
              <Facebook className="w-5 h-5" />
              <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline">Facebook</span>
            </a>
          </MagneticWrapper>
        </div>

        <MagneticWrapper>
          <button
            onClick={scrollToTop}
            className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-matte-charcoal transition-all duration-500 group"
          >
            <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
          </button>
        </MagneticWrapper>
      </div>
      
      <div className="mt-20 text-center">
        <p className="text-[10px] font-black text-white/20 uppercase tracking-[1em]">IRON • DISCIPLINE • GROWTH</p>
      </div>
    </footer>
  );
}
