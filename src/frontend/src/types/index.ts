export interface Category {
  id: string;
  name: string;
  emoji: string;
  slug: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  unit: string;
  imageUrl: string;
  category: string;
  categorySlug: string;
  inStock: boolean;
  isPopular?: boolean;
  isDealOfDay?: boolean;
  rating?: number;
  reviewCount?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}

export type OrderStatus =
  | "placed"
  | "confirmed"
  | "packing"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type PaymentMethod = "card" | "upi" | "cod" | "wallet";

export interface Address {
  id: string;
  label: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  lat?: number;
  lng?: number;
}

export interface OrderItem {
  product: Product;
  quantity: number;
  priceAtOrder: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  status: OrderStatus;
  totalPrice: number;
  deliveryAddress: Address;
  paymentMethod: PaymentMethod;
  placedAt: string;
  estimatedDelivery: string;
  statusUpdates: { status: OrderStatus; time: string; label: string }[];
}
