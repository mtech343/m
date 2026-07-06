import { motion } from 'motion/react';
import { TiltWrapper } from './Animations';
import { Dumbbell, Trophy, Maximize, CircleDollarSign } from 'lucide-react';

const services = [
  {
    title: 'Imported Exercise Machines',
    description: 'Top-tier, biomechanically optimized gear engineered for peak muscle tracking and safety.',
    icon: Dumbbell,
    color: 'cyber-red',
  },
  {
    title: 'Highly Skilled Trainers',
    description: 'Certified coaching guides ready to structure progression forms and nutrition correctly.',
    icon: Trophy,
    color: 'acid-green',
  },
  {
    title: 'Wide Space & Pure Weights',
    description: 'Generous floor space stocked with an abundance of clean, pure weight dumbbells and plates.',
    icon: Maximize,
    color: 'white',
  },
  {
    title: 'Fair & Reasonable Fees',
    description: 'Absolute maximum fitness value-packed structural pricing layouts accessible to all city residents.',
    icon: CircleDollarSign,
    color: 'cyber-red',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 bg-[#0B0C0E]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-cyber-red font-black uppercase tracking-[0.4em] text-xs mb-6 block">Elite Standards</span>
          <h2 className="text-5xl md:text-7xl font-black leading-none mb-8">
            POWERED BY<br />PRECISION
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <TiltWrapper key={service.title} className="h-full">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="h-full bg-matte-charcoal border border-white/10 p-8 flex flex-col items-center text-center group hover:border-acid-green transition-colors duration-500"
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-8 bg-white/5 border border-white/10 group-hover:bg-acid-green group-hover:border-acid-green transition-all duration-500`}>
                  <service.icon className={`w-8 h-8 group-hover:text-matte-charcoal transition-colors duration-500`} />
                </div>
                
                <h3 className="text-xl font-black uppercase tracking-tighter mb-4 leading-tight group-hover:text-acid-green transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-tech-gray text-sm leading-relaxed mb-8">
                  {service.description}
                </p>

                <div className="mt-auto pt-6 w-full border-t border-white/5 flex justify-center">
                  <div className="w-2 h-2 rounded-full bg-cyber-red group-hover:w-12 group-hover:bg-acid-green transition-all duration-500" />
                </div>
              </motion.div>
            </TiltWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
