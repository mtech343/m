import { motion } from 'motion/react';
import { MagneticWrapper } from './Animations';
import { ArrowRight, MessageSquare } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Industrial Grid Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute inset-0 bg-gradient-to-t from-matte-charcoal via-transparent to-matte-charcoal" />
        
        {/* Glow Pulses */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 -left-20 w-96 h-96 bg-acid-green rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-cyber-red rounded-full blur-[150px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
        >
          <span className="w-2 h-2 bg-acid-green rounded-full animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-acid-green">Jhelum City's #1 Rated Gym</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-8xl lg:text-9xl font-display font-black leading-[0.9] mb-8"
        >
          TRANSFORMING<br />
          <span className="relative inline-block">
            STRENGTH
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute -bottom-2 left-0 w-full h-3 md:h-5 bg-cyber-red -z-10 origin-left skew-x-[-15deg]"
            />
          </span><br />
          INTO ART
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-tech-gray text-lg md:text-2xl max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
        >
          Jhelum City's Ultimate Fitness Core. Well-Equipped Machines & Expert Trainers for the Serious Athlete.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <MagneticWrapper>
            <a
              href="#gallery"
              className="group relative px-8 py-5 bg-acid-green text-matte-charcoal font-black uppercase tracking-widest text-sm rounded-sm flex items-center gap-3 overflow-hidden transition-all"
            >
              <span className="relative z-10">Explore Gym Floor</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
          </MagneticWrapper>

          <MagneticWrapper>
            <a
              href="https://wa.me/923335777381"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-5 border-2 border-white/20 text-white font-black uppercase tracking-widest text-sm rounded-sm flex items-center gap-3 hover:border-cyber-red transition-colors"
            >
              <span>WhatsApp Us</span>
              <MessageSquare className="w-5 h-5 text-cyber-red group-hover:scale-110 transition-transform" />
            </a>
          </MagneticWrapper>
        </motion.div>
      </div>

      {/* Side Metadata */}
      <div className="absolute left-10 bottom-10 hidden lg:block">
        <div className="flex flex-col gap-1 text-[10px] font-mono text-tech-gray/50 tracking-widest uppercase">
          <span>LAT: 32.9341463</span>
          <span>LONG: 73.7265989</span>
        </div>
      </div>
    </section>
  );
}
