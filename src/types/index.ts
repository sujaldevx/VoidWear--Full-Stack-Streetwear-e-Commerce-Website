// ─── Product ──────────────────────────────────────────────────────────────────
export interface Product {
  _id: string;
  name: string;
  slug: string;
  price: number;          // stored in smallest currency unit (paise)
  description: string;
  sizes: string[];
  stock: Record<string, number>;
  images: string[];
  category: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── Cart ─────────────────────────────────────────────────────────────────────
export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
  slug: string;
}

// ─── Order ────────────────────────────────────────────────────────────────────
export type PaymentStatus = 'pending' | 'paid' | 'failed';
export type OrderStatus   = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  size: string;
  quantity: number;
  price: number;
}

export interface Order {
  _id: string;
  customerEmail: string;
  customerName: string;
  items: OrderItem[];
  totalPrice: number;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  stripeSessionId: string;
  stripePaymentIntentId?: string;
  shippingAddress?: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postal_code: string;
    country: string;
  };
  createdAt: string;
  updatedAt: string;
}

// ─── API Response ─────────────────────────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
