import { CartItem } from './cart.model';

export type PaymentMethod = 'card' | 'cash';
export type OrderStatus = 'processing' | 'shipped' | 'delivered';

export interface ShippingInfo {
  fullName: string;
  phone: string;
  city: string;
  address: string;
}

export interface Order {
  id: string;
  userId: number;
  items: CartItem[];
  total: number;
  paymentMethod: PaymentMethod;
  shipping: ShippingInfo;
  status: OrderStatus;
  createdAt: string;
}
