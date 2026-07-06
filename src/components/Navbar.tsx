import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram, Facebook } from 'lucide-react';
import { MagneticWrapper } from './Animations';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Services', href: '#services' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 md:px-12">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <motion.a
          href="#home"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 group"
        >
          <div className="w-10 h-10 bg-cyber-red flex items-center justify-center rotate-45 group-hover:rotate-0 transition-transform duration-500">
            <span className="text-white font-black text-xl -rotate-45 group-hover:rotate-0 transition-transform duration-500">M</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-black text-xl tracking-tighter">MUSCLE BUILD</span>
            <span className="text-[10px] text-acid-green font-bold tracking-[0.2em]">GYM JHELUM</span>
          </div>
        </motion.a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <MagneticWrapper key={link.name}>
              <motion.a
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-sm font-bold uppercase tracking-widest hover:text-acid-green transition-colors"
              >
                {link.name}
              </motion.a>
            </MagneticWrapper>
          ))}
          <MagneticWrapper>
            <a
              href="#contact"
              className="bg-cyber-red text-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest hover:bg-white hover:text-cyber-red transition-all duration-300"
            >
              Join Now
            </a>
          </MagneticWrapper>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(true)}
          className="md:hidden p-2 text-white"
          aria-label="Toggle Menu"
        >
          <Menu className="w-8 h-8" />
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-matte-charcoal/90 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-matte-charcoal border-l border-white/10 z-[70] p-10 flex flex-col"
            >
              <div className="flex justify-end mb-12">
                <button onClick={() => setIsOpen(false)}>
                  <X className="w-10 h-10 text-acid-green" />
                </button>
              </div>

              <div className="flex flex-col gap-6">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setIsOpen(false)}
                    className="text-4xl font-display font-black uppercase tracking-tighter hover:text-cyber-red transition-colors"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>

              <div className="mt-auto pt-10 border-t border-white/10 flex flex-col gap-6">
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-cyber-red transition-colors">
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-cyber-red transition-colors">
                    <Facebook className="w-6 h-6" />
                  </a>
                </div>
                <p className="text-tech-gray text-xs leading-relaxed">
                  WPMG+MM6, Machine Mohalla No.2, Jhelum, 49600, Pakistan
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
