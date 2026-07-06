import { motion } from 'motion/react';
import { Phone, MapPin, Clock, MessageCircle, Send } from 'lucide-react';
import { MagneticWrapper } from './Animations';

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-[#0B0C0E] relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Side: Info */}
          <div>
            <span className="text-cyber-red font-black uppercase tracking-[0.4em] text-xs mb-6 block">Direct Intel</span>
            <h2 className="text-5xl md:text-7xl font-black leading-none mb-12">CONNECT<br />WITH US</h2>
            
            <div className="space-y-12">
              <div className="flex gap-6 group">
                <div className="w-16 h-16 shrink-0 bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-cyber-red transition-colors duration-500">
                  <Phone className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-tech-gray mb-2">Phone / WhatsApp</h4>
                  <a href="tel:+923335777381" className="text-3xl font-display font-black hover:text-acid-green transition-colors">+92 333 5777381</a>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-16 h-16 shrink-0 bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-acid-green group-hover:text-matte-charcoal transition-colors duration-500">
                  <MapPin className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-tech-gray mb-2">Location</h4>
                  <p className="text-2xl font-display font-black leading-tight">WPMG+MM6, Machine Mohalla No.2, Jhelum, 49600, Pakistan</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-16 h-16 shrink-0 bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-matte-charcoal transition-colors duration-500">
                  <Clock className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-tech-gray mb-2">Operation Hours</h4>
                  <p className="text-3xl font-display font-black">Open until 11:59 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-16 border-t border-white/5">
              <MagneticWrapper>
                <a
                  href="https://wa.me/923335777381"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-4 bg-acid-green text-matte-charcoal px-10 py-5 font-black uppercase tracking-widest text-sm rounded-sm hover:scale-105 transition-transform"
                >
                  <MessageCircle className="w-6 h-6" />
                  Start Training Today
                </a>
              </MagneticWrapper>
            </div>
          </div>

          {/* Right Side: Map */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-cyber-red to-acid-green opacity-20 blur-2xl group-hover:opacity-40 transition-opacity duration-500" />
            <div className="relative h-full min-h-[450px] border border-white/10 bg-white/5 overflow-hidden rounded-sm">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d26789.10852901322!2d73.7265989!3d32.9341463!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391f90ddb0394333%3A0x339c7ca64e421f1a!2sMuscle%20Build%20Gym!5e0!3m2!1sen!2s!4v1783343953338!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '350px', filter: 'invert(90%) hue-rotate(180deg)' }} 
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Bubble */}
      <motion.a
        href="https://wa.me/923335777381"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-10 right-10 z-[80] w-16 h-16 bg-acid-green text-matte-charcoal rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(173,255,47,0.5)] group"
      >
        <MessageCircle className="w-8 h-8 group-hover:scale-110 transition-transform" />
        <span className="absolute right-full mr-4 px-4 py-2 bg-white text-matte-charcoal font-black text-[10px] uppercase tracking-widest rounded-sm opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl">
          CHAT WITH US
        </span>
      </motion.a>
    </section>
  );
}
