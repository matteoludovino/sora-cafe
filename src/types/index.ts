export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'coffee' | 'tea' | 'pastry' | 'special';
  image: string;
  popular?: boolean;
  tag?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
}

export type Category = 'all' | 'coffee' | 'tea' | 'pastry' | 'special';
