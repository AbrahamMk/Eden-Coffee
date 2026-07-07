export interface Product {
  id: string;
  name: string;
  category: 'coffee' | 'peanut-butter';
  price: number; // in USD or ETB? Let's use both or USD with ETB equivalent, e.g. $12.50 / ~750 ETB
  description: string;
  longDescription: string;
  image: string;
  origin: string;
  profile: string; // flavor profile
  attributes: {
    label: string;
    value: string;
  }[];
  options?: {
    name: string;
    choices: string[];
  }[];
}

export interface CartItem {
  id: string; // unique item id: product.id + selected option values serialized
  product: Product;
  quantity: number;
  selectedOptions: { [optionName: string]: string };
}

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface OrderDetails {
  items: CartItem[];
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  deliveryAddress: string;
  paymentMethod: string;
  notes?: string;
}
