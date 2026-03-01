export interface OrderItem {
  productId: string;
  productName: string;
  productImageUrl?: string;
  productGradient: string;
  quantity: number;
  price: number;
  unit: string;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface Address {
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  address: Address;
  createdAt: string;
  updatedAt: string;
}
