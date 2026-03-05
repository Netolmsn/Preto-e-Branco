import React from 'react';
import {motion} from 'motion/react';
import {Phone, ArrowDown} from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col lg:flex-row overflow-hidden bg-black">
      {/* Left Content */}
      <div className="flex-1 flex flex-col justify-center px-6 lg:px-20 py-32 lg:py-0 z-20">
        <motion.div initial={{opacity: 0, x: -50}} animate={{opacity: 1, x: 0}} transition={{duration: 0.8}}>
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px w-12 bg-highlight" />
            <span className="text-highlight tracking-[0.3em] uppercase text-sm font-medium">
              Goiânia • Pioneiro
            </span>
          </div>

          <div className="mb-8">
            <div className="flex flex-col">
              <span className="text-8xl md:text-9xl font-bold tracking-tighter leading-none">PRETO</span>
              <div className="flex items-center gap-4">
                <span className="text-6xl md:text-8xl font-light text-highlight">&</span>
                <span className="text-8xl md:text-9xl font-bold tracking-tighter leading-none">BRANCO</span>
              </div>
              <span className="text-xl tracking-[0.5em] font-light mt-4 text-white/40">MOTEL • GOIÂNIA</span>
            </div>
          </div>

          <p className="text-lg md:text-xl font-light text-white/60 max-w-md mb-12 leading-relaxed">
            Discrição absoluta e conforto inigualável na Avenida Consolação. O refúgio perfeito para seus momentos
            mais intensos.
          </p>

          <div className="flex flex-wrap gap-6">
            <a
              href="https://wa.me/5562993148177"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black px-12 py-5 rounded-full text-lg font-bold flex items-center gap-3 hover:bg-highlight transition-all hover:scale-105 shadow-xl"
            >
              <Phone size={20} /> RESERVAR AGORA
            </a>
            <a
              href="#suites"
              className="group flex items-center gap-4 text-lg font-medium tracking-widest uppercase hover:text-highlight transition-colors"
            >
              Ver Suítes
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-highlight transition-colors">
                <ArrowDown size={20} />
              </div>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Right Image */}
      <div className="flex-1 relative min-h-[50vh] lg:min-h-screen">
        <motion.div
          initial={{opacity: 0, scale: 1.1}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 1.5}}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent z-10 hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 lg:hidden" />
          <img
            src="/images/master.jpg"
            alt="Fachada Motel Preto & Branco"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Floating Detail */}
        <motion.div
          initial={{opacity: 0, y: 50}}
          animate={{opacity: 1, y: 0}}
          transition={{delay: 1, duration: 0.8}}
          className="absolute bottom-12 right-12 z-20 hidden md:block"
        >
          <div className="bg-black/40 backdrop-blur-xl border border-white/10 p-6 rounded-2xl max-w-xs">
            <p className="text-xs uppercase tracking-widest text-highlight mb-2">Destaque</p>
            <p className="text-sm text-white/80 leading-relaxed">
              Suítes com hidromassagem e iluminação temática para uma experiência completa.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
