import React from 'react';
import {motion} from 'motion/react';
import {HISTORY} from '../constants';

export default function History() {
  return (
    <section id="historia" className="py-24 bg-zinc-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">A VISÃO DE DINO</h2>
            <p className="text-highlight tracking-widest uppercase">Legado &amp; Tradição desde os anos 80</p>
          </div>
          <div className="text-right max-w-md">
            <p className="text-white/60 leading-relaxed italic">
              "Identificamos a carência de entretenimento na região Sudoeste quando a BR-153 ainda nem era o que é
              hoje."
            </p>
          </div>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {HISTORY.map((event, index) => (
              <motion.div
                key={event.year}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                transition={{delay: index * 0.2}}
                viewport={{once: true}}
                className="relative z-10"
              >
                <div className="bg-black border border-white/10 p-8 rounded-2xl hover:border-white/30 transition-colors group">
                  <span className="text-4xl font-display font-bold text-highlight mb-4 block group-hover:scale-110 transition-transform origin-left">
                    {event.year}
                  </span>
                  <h3 className="text-xl font-bold mb-3 uppercase tracking-tight">{event.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{opacity: 0, x: -50}} whileInView={{opacity: 1, x: 0}} viewport={{once: true}}>
            <img
              src="https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80"
              alt="Fachada Histórica"
              className="rounded-3xl hover:scale-[1.02] transition-all duration-700 shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="space-y-6">
            <h3 className="text-3xl font-bold tracking-tight">O PIONEIRO DO SUDOESTE</h3>
            <p className="text-white/70 leading-relaxed">
              Antes da BR-153 se tornar o polo moteleiro de Goiânia, Dino já enxergava o potencial da Avenida
              Consolação. Com sua experiência no ramo de vidros, ele construiu não apenas um motel, mas um refúgio de
              discrição e praticidade para os moradores do Eldorado, Vila União e Jardim Atlântico.
            </p>
            <p className="text-white/70 leading-relaxed">
              Hoje, o Preto &amp; Branco mantém a essência de seu fundador: um serviço direto, honesto e focado no que
              realmente importa.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
