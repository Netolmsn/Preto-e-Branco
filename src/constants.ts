import {Suite, Product, HistoryEvent} from './types';

export const SUITES: Suite[] = [
  {
    id: 'standard',
    name: 'Suíte Standard',
    description:
      'A clássica experiência com cama redonda, iluminação temática e o essencial para sua privacidade.',
    image: '/images/standard-1.jpg',
    panorama: '/images/standard-2.jpg',
    price: 'R$ 59,00',
    features: ['Cama redonda', 'Ar-condicionado', 'TV LED', 'Canais adultos'],
  },
  {
    id: 'luxo',
    name: 'Suíte Luxo',
    description:
      'Conforto e sofisticação com design em madeira, iluminação embutida e enxoval premium.',
    image: '/images/luxo.jpg',
    panorama: '/images/luxo.jpg',
    price: 'R$ 89,00',
    features: ['Design moderno', 'Frigobar', 'Cama king size', 'Iluminação temática'],
  },
  {
    id: 'master',
    name: 'Suíte Master',
    description:
      'A experiência suprema com hidromassagem, amplo espaço e área de estar reservada.',
    image: '/images/master.jpg',
    panorama: '/images/master.jpg',
    price: 'R$ 149,00',
    features: ['Hidromassagem', 'Amplo espaço', 'Área de estar', 'Garagem privativa'],
  },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Óleo de Massagem Hot',
    category: 'Bem-estar',
    price: 'R$ 25,00',
    image: '/images/sexshop-hero.jpg',
  },
  {
    id: '2',
    name: 'Gel Excitante',
    category: 'Prazer',
    price: 'R$ 35,00',
    image:
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=400&h=400&fit=crop',
  },
  {
    id: '3',
    name: 'Kit Sensual Premium',
    category: 'Acessórios',
    price: 'R$ 55,00',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=400&h=400&fit=crop',
  },
  {
    id: '4',
    name: 'Vibrador Bullet',
    category: 'Brinquedos',
    price: 'R$ 45,00',
    image: '/images/sexshop-bullet.jpg',
  },
];

export const HISTORY: HistoryEvent[] = [
  {
    year: '1982',
    title: 'A Visão de Dino',
    description:
      'Dino percebe a carência de entretenimento de qualidade na região Sudoeste de Goiânia.',
    image: '/images/standard-1.jpg',
  },
  {
    year: '1985',
    title: 'O Nascimento do Preto & Branco',
    description: 'Inauguração do Preto & Branco Motel, pioneiro na Avenida Consolação.',
    image: '/images/gallery-1.jpg',
  },
  {
    year: '1990',
    title: 'Expansão e Modernização',
    description:
      'Novas suítes com hidromassagem e design contemporâneo são adicionadas.',
    image: '/images/master.jpg',
  },
  {
    year: 'Hoje',
    title: 'Legado de Excelência',
    description: 'Consolidado como referência em discrição e conforto em Goiânia.',
    image: '/images/luxo.jpg',
  },
];
