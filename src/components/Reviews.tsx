import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Ibtehaj Mirza',
    role: 'Local Guide',
    comment: 'A great place for fitness lovers with well-equipped machines, clean space, and helpful trainers who guide you properly. The environment is motivating, and fees are reasonable.',
  },
  {
    name: 'Hamza Malik',
    role: 'Local Guide',
    comment: 'The facilities are top-notch with modern equipment and clean spaces. The trainers are highly skilled and always ready to help!',
  },
  {
    name: 'Yaseen Tariq',
    role: 'Member',
    comment: 'Believe me it is the best gym inside Jhelum city. A lot of dumbbells with pure weights and best and imported machines. A lot of windows for fresh air!',
  },
  // Duplicate for seamless infinite scroll
  {
    name: 'Ibtehaj Mirza',
    role: 'Local Guide',
    comment: 'A great place for fitness lovers with well-equipped machines, clean space, and helpful trainers who guide you properly. The environment is motivating, and fees are reasonable.',
  },
  {
    name: 'Hamza Malik',
    role: 'Local Guide',
    comment: 'The facilities are top-notch with modern equipment and clean spaces. The trainers are highly skilled and always ready to help!',
  },
  {
    name: 'Yaseen Tariq',
    role: 'Member',
    comment: 'Believe me it is the best gym inside Jhelum city. A lot of dumbbells with pure weights and best and imported machines. A lot of windows for fresh air!',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32 overflow-hidden bg-matte-charcoal">
      <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
        <span className="text-acid-green font-black uppercase tracking-[0.4em] text-xs mb-6 block">Real Testimony</span>
        <h2 className="text-5xl md:text-7xl font-black leading-none">THE IRON<br />VOICE</h2>
      </div>

      {/* Infinite Scroller */}
      <div className="flex relative">
        <motion.div
          animate={{
            x: [0, -100 + '%'],
          }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex gap-8 whitespace-nowrap"
          whileHover={{ animationPlayState: 'paused' }}
        >
          {reviews.map((review, i) => (
            <div
              key={i}
              className="w-[400px] md:w-[500px] shrink-0 p-8 md:p-12 bg-white/5 border border-white/10 border-l-4 border-l-cyber-red relative group hover:bg-white/10 transition-colors"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-acid-green opacity-20 group-hover:opacity-40 transition-opacity" />
              
              <div className="flex gap-1 mb-8">
                {[...Array(5)].map((_, j) => (
                  <div key={j} className="w-4 h-4 bg-acid-green clip-star" style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }} />
                ))}
              </div>

              <p className="text-xl md:text-2xl font-medium leading-relaxed mb-10 whitespace-normal text-white">
                "{review.comment}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-cyber-red flex items-center justify-center font-black text-xl">
                  {review.name[0]}
                </div>
                <div>
                  <h4 className="font-display font-black uppercase tracking-tighter text-lg">{review.name}</h4>
                  <p className="text-acid-green text-[10px] font-black uppercase tracking-widest">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
