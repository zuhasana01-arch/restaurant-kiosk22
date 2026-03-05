export type Mode = 'standard' | 'accessibility';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  ingredients: string[];
}

export interface CustomizationOption {
  id: string;
  label: string;
  type: 'remove' | 'add';
  ingredient: string;
}

export interface OrderItem {
  id: string;
  menuItem: MenuItem;
  customizations: string[]; // removed/added ingredients
  quantity: number;
}

export interface Order {
  items: OrderItem[];
  subtotal: number;
  total: number;
}

export interface PaymentState {
  status: 'idle' | 'processing' | 'success' | 'error';
  errorMessage?: string;
}
