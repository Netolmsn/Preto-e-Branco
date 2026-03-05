import React from 'react';
import { motion } from 'motion/react';

const GALLERY_IMAGES = [
  {url: '/images/standard-1.jpg', size: 'large'},
  {url: '/images/master.jpg', size: 'wide'},
  {url: '/images/luxo.jpg', size: 'tall'},
  {url: '/images/standard-2.jpg', size: 'square'},
  {url: '/images/gallery-1.jpg', size: 'square'},
  {url: '/images/gallery-2.jpg', size: 'square'},
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 uppercase">
              Atmosfera <span className="text-stroke">P&B</span>
            </h2>
            <p className="text-highlight tracking-widest uppercase">
              Cada detalhe pensado para sua privacidade e prazer
            </p>
          </div>
          <div className="text-right space-y-3">
            <p className="text-white/40 text-sm uppercase tracking-widest">Ambientes higienizados e discretos</p>
            <div className="flex justify-end">
              <span className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs tracking-[0.25em] text-white/70">
                Acomodações &amp; Suítes
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[300px]">
          {GALLERY_IMAGES.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-2xl group ${
                image.size === 'tall' ? 'row-span-2' : 
                image.size === 'wide' ? 'col-span-2' : 
                image.size === 'large' ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <img
                src={image.url}
                alt={`Galeria ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-12 h-12 border border-white rounded-full flex items-center justify-center">
                  <span className="text-white text-xs uppercase tracking-tighter">Ver</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
