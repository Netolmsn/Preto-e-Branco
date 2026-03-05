import React, {Suspense, useState} from 'react';
import {Canvas} from '@react-three/fiber';
import {OrbitControls, Sphere, useTexture} from '@react-three/drei';
import {motion, AnimatePresence} from 'motion/react';
import {Maximize2, X, ChevronLeft, ChevronRight} from 'lucide-react';
import {SUITES} from '../constants';
import {Suite} from '../types';

function Panorama({url}: {url: string}) {
  const texture = useTexture(url);
  return (
    <Sphere args={[500, 60, 40]} scale={[-1, 1, 1]}>
      <meshBasicMaterial map={texture} side={2} />
    </Sphere>
  );
}

export default function Suites360() {
  const [selectedSuite, setSelectedSuite] = useState<Suite | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSuite = () => setCurrentIndex((prev) => (prev + 1) % SUITES.length);
  const prevSuite = () => setCurrentIndex((prev) => (prev - 1 + SUITES.length) % SUITES.length);

  const suite = SUITES[currentIndex];

  return (
    <section id="suites" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">ACOMODAÇÕES 360</h2>
          <p className="text-highlight tracking-widest uppercase">Explore nossas suítes em realidade virtual</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative group overflow-hidden rounded-3xl aspect-video bg-zinc-900">
            <img
              src={suite.image}
              alt={suite.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
              <button
                onClick={() => setSelectedSuite(suite)}
                className="bg-white text-black px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-highlight transition-colors"
              >
                <Maximize2 size={18} /> TOUR VIRTUAL 360°
              </button>
            </div>

            <button
              onClick={prevSuite}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 p-2 rounded-full hover:bg-black transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSuite}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 p-2 rounded-full hover:bg-black transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-4xl font-bold mb-2 uppercase">{suite.name}</h3>
              <p className="text-2xl text-highlight font-display italic">{suite.price}</p>
            </div>
            <p className="text-white/60 leading-relaxed text-lg">{suite.description}</p>
            <div className="grid grid-cols-2 gap-4">
              {suite.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm text-white/80">
                  <div className="w-1.5 h-1.5 bg-highlight rounded-full" />
                  {feature}
                </div>
              ))}
            </div>
            <a
              href={`https://wa.me/5562993148177?text=Olá, gostaria de reservar a ${suite.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-black px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform"
            >
              RESERVAR ESTA SUÍTE
            </a>
          </div>
        </div>
      </div>

      {/* 360 Modal */}
      <AnimatePresence>
        {selectedSuite && (
          <motion.div initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}} className="fixed inset-0 z-[100] bg-black flex flex-col">
            <div className="p-6 flex justify-between items-center bg-black/50 backdrop-blur-md absolute top-0 left-0 w-full z-10">
              <h3 className="text-xl font-bold uppercase tracking-widest">{selectedSuite.name} - TOUR 360°</h3>
              <button onClick={() => setSelectedSuite(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={32} />
              </button>
            </div>

            <div className="flex-1">
              <Canvas camera={{position: [0, 0, 0.1]}}>
                <Suspense fallback={null}>
                  <Panorama url={selectedSuite.panorama} />
                  <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={-0.5} autoRotate autoRotateSpeed={0.5} />
                </Suspense>
              </Canvas>
            </div>

            <div className="p-6 text-center text-white/50 text-sm uppercase tracking-widest bg-black/50 backdrop-blur-md absolute bottom-0 left-0 w-full">
              Arraste para explorar o ambiente
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
