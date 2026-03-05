import React, {useState} from 'react';
import {motion} from 'motion/react';
import {ShoppingBag, Search} from 'lucide-react';
import {PRODUCTS} from '../constants';

export default function SexShop() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="sexshop" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">SEX SHOP EXCLUSIVE</h2>
            <p className="text-highlight tracking-widest uppercase">Discrição e prazer ao seu alcance</p>
          </div>
          <div className="text-right">
            <p className="text-white/40 text-sm max-w-xs">
              Produtos selecionados para tornar sua estadia ainda mais especial. Peça pela recepção com total
              discrição.
            </p>
          </div>
        </div>

        <div className="mb-14">
          <img
            src="/images/sexshop-hero.jpg"
            alt="Brinquedos disponíveis na recepção"
            className="w-full h-[340px] object-cover rounded-3xl border border-white/10 shadow-2xl"
            loading="lazy"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <motion.div
              key={product.id}
              initial={{opacity: 0, scale: 0.9}}
              whileInView={{opacity: 1, scale: 1}}
              viewport={{once: true}}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="glass-card overflow-hidden group cursor-pointer"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div
                  className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
                    hoveredId === product.id ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <Search className="text-white" size={32} />
                </div>
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase tracking-widest border border-white/10">
                  {product.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold mb-1 uppercase tracking-tight">{product.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-highlight font-display italic">{product.price}</span>
                  <ShoppingBag size={18} className="text-white/30 group-hover:text-white transition-colors" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-white/50 mb-6">Consulte o catálogo completo disponível em sua suíte.</p>
          <a
            href="https://wa.me/5562993148177?text=Olá, gostaria de ver o catálogo do Sex Shop"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/20 px-8 py-3 rounded-full hover:bg-white hover:text-black transition-all font-bold uppercase tracking-widest text-sm"
          >
            SOLICITAR CATÁLOGO DIGITAL
          </a>
        </div>
      </div>
    </section>
  );
}
