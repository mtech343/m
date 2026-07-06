import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Category, GalleryItem } from '../types';
import { X, ZoomIn } from 'lucide-react';

const categories: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Strength Training', value: 'strength' },
  { label: 'Free Weights', value: 'weights' },
  { label: 'Cardio Zone', value: 'cardio' },
  { label: 'Personal Training', value: 'training' },
];

const galleryItems: GalleryItem[] = [
  { id: '1', title: 'Heavy Dumbbell Rack', category: 'weights', imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop' },
  { id: '2', title: 'Olympic Power Rack', category: 'strength', imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop' },
  { id: '3', title: 'Cardio Performance Line', category: 'cardio', imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop' },
  { id: '4', title: '1-on-1 Coaching Space', category: 'training', imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop' },
  { id: '5', title: 'Chest Press Hub', category: 'strength', imageUrl: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop' },
  { id: '6', title: 'Precision Weight Plates', category: 'weights', imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = activeCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-xl">
            <span className="text-acid-green font-black uppercase tracking-[0.4em] text-xs mb-6 block">Visual Performance</span>
            <h2 className="text-5xl md:text-6xl font-black leading-[0.95]">
              GYM FLOOR<br />SHOWCASE
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeCategory === cat.value 
                    ? 'bg-cyber-red text-white' 
                    : 'bg-white/5 text-tech-gray hover:bg-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-square overflow-hidden cursor-pointer"
                onClick={() => setSelectedImage(item.imageUrl)}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-cyber-red/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-8 text-center">
                  <ZoomIn className="w-12 h-12 text-white mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300" />
                  <h4 className="text-xl font-black uppercase tracking-tighter mb-2">{item.title}</h4>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">{item.category}</p>
                </div>

                {/* Animated Border Reveal */}
                <div className="absolute inset-4 border border-white/0 group-hover:border-white/40 transition-all duration-500 pointer-events-none" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-matte-charcoal/95 backdrop-blur-xl flex items-center justify-center p-6 md:p-20"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              className="absolute top-10 right-10 text-acid-green hover:text-white transition-colors"
            >
              <X className="w-12 h-12" />
            </motion.button>
            
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selectedImage}
              className="max-w-full max-h-full object-contain shadow-2xl shadow-black"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
