import React from 'react';
import {Instagram, Facebook, Phone, Mail} from 'lucide-react';
import LogoMark from './LogoMark';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <LogoMark variant="badge" tagline="Motel Goiânia" className="mb-6" />
            <p className="text-white/50 max-w-sm leading-relaxed">
              O pioneiro da região Sudoeste de Goiânia. Tradição, discrição e praticidade para seus momentos mais
              especiais desde 1985.
            </p>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Links Rápidos</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li>
                <a href="#historia" className="hover:text-white transition-colors">
                  Nossa História
                </a>
              </li>
              <li>
                <a href="#suites" className="hover:text-white transition-colors">
                  Nossas Suítes
                </a>
              </li>
              <li>
                <a href="#sexshop" className="hover:text-white transition-colors">
                  Sex Shop
                </a>
              </li>
              <li>
                <a href="#localizacao" className="hover:text-white transition-colors">
                  Localização
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Contato</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={14} /> (62) 99314-8177
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} /> lollatelles@gmail.com
              </li>
              <li className="flex gap-4 pt-2">
                <a href="#" className="hover:text-white transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  <Facebook size={20} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30 uppercase tracking-widest">
          <p>© 2026 PRETO & BRANCO MOTEL. TODOS OS DIREITOS RESERVADOS.</p>
          <p>Desenvolvido com paixão em Goiânia</p>
        </div>
      </div>
    </footer>
  );
}
