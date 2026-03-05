export interface Suite {
  id: string;
  name: string;
  description: string;
  image: string;
  panorama: string;
  price: string;
  features: string[];
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
}

export interface HistoryEvent {
  year: string;
  title: string;
  description: string;
  image?: string;
}
