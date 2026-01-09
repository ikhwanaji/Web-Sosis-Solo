export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  tag: 'Best Seller' | 'Pedas' | 'Original';
}

export interface CartItem extends Product {
  quantity: number;
}

// Extend Window for Midtrans Snap
declare global {
  interface Window {
    snap: {
      pay: (token: string, options?: object) => void;
    };
  }
}
