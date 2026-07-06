import { motion } from 'motion/react';
import { TiltWrapper } from './Animations';
import { Star, Users, ShieldCheck } from 'lucide-react';

const stats = [
  { label: 'Google Rating', value: '4.6', icon: Star, suffix: ' Stars' },
  { label: 'Verified Reviews', value: '140+', icon: Users, suffix: '' },
  { label: 'Training Space', value: 'Pure', icon: ShieldCheck, suffix: ' Weights' },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 bg-[#0B0C0E]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: 3D Image Frame */}
        <div className="order-2 lg:order-1">
          <TiltWrapper className="w-full aspect-square md:aspect-[4/5] max-w-lg mx-auto">
            <div className="relative w-full h-full p-4 border border-white/10 bg-white/5 rounded-2xl overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
                alt="Muscle Build Gym Interior"
                className="w-full h-full object-cover rounded-xl grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-charcoal via-transparent to-transparent opacity-60" />
              
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-sm font-black uppercase tracking-widest text-acid-green mb-2">Architectural Excellence</p>
                <h3 className="text-2xl font-black leading-tight">WIDE SPACE & OPEN FRESH AIR WINDOWS</h3>
              </div>
            </div>
          </TiltWrapper>
        </div>

        {/* Right: Content */}
        <div className="order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-cyber-red font-black uppercase tracking-[0.4em] text-xs mb-6 block">The Iron Heritage</span>
            <h2 className="text-5xl md:text-6xl font-black mb-8 leading-[0.95]">
              JHELUM'S PREMIER<br />
              <span className="text-acid-green">FITNESS HUB</span>
            </h2>
            <p className="text-tech-gray text-lg mb-8 leading-relaxed">
              Experience the pinnacle of physical architecture at Muscle Build Gym. Our facility is designed for optimum training stamina, featuring a wide-open layout with strategic windows for maximum fresh air circulation.
            </p>
            <p className="text-white text-lg mb-12 font-medium">
              We focus on pristine clean spaces, dedicated proper coaching, and an environment that demands excellence from every member.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white/5 border border-white/10 hover:border-cyber-red transition-all duration-300 group"
                >
                  <stat.icon className="w-6 h-6 text-cyber-red mb-4 group-hover:scale-110 transition-transform" />
                  <div className="text-3xl font-black mb-1">
                    {stat.value}<span className="text-sm font-bold text-tech-gray">{stat.suffix}</span>
                  </div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-tech-gray">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
