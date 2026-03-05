import React from 'react';
import {motion} from 'motion/react';
import {MapPin, Navigation, Clock} from 'lucide-react';

export default function Location() {
  return (
    <section id="localizacao" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{opacity: 0, x: -30}} whileInView={{opacity: 1, x: 0}} viewport={{once: true}} className="space-y-8">
            <div>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">LOCALIZAÇÃO ESTRATÉGICA</h2>
              <p className="text-highlight tracking-widest uppercase">Acesso rápido via Av. Consolação</p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-white/10 p-3 rounded-xl h-fit">
                  <MapPin className="text-highlight" />
                </div>
                <div>
                  <h4 className="font-bold uppercase mb-1">Endereço</h4>
                  <p className="text-white/60">Av. Consolação, Qd. 12, Lt. 05 - Vila União, Goiânia - GO</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-white/10 p-3 rounded-xl h-fit">
                  <Navigation className="text-highlight" />
                </div>
                <div>
                  <h4 className="font-bold uppercase mb-1">Proximidade</h4>
                  <p className="text-white/60">A poucos minutos do Jardim Atlântico, Setor Sudoeste e Bairro Eldorado.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-white/10 p-3 rounded-xl h-fit">
                  <Clock className="text-highlight" />
                </div>
                <div>
                  <h4 className="font-bold uppercase mb-1">Funcionamento</h4>
                  <p className="text-white/60">Aberto 24 horas por dia, todos os dias da semana.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="https://share.google/1rXuejZDHk8tmfYxM"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-black px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform"
              >
                <Navigation size={18} /> COMO CHEGAR
              </a>
              <a
                href="https://share.google/1rXuejZDHk8tmfYxM"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors"
              >
                VER NO GOOGLE
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, scale: 0.95}}
            whileInView={{opacity: 1, scale: 1}}
            viewport={{once: true}}
            className="h-[500px] rounded-3xl overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-1000"
          >
            {/* Embedded Google Map Placeholder */}
            <iframe
              title="Localização Preto & Branco Motel"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.468234386828!2d-49.3034567!3d-16.7034567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDQyJzEyLjQiUyA0OcKwMTgnMTIuNCJX!5e0!3m2!1spt-BR!2sbr!4v1620000000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{border: 0}}
              allowFullScreen={true}
              loading="lazy"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
