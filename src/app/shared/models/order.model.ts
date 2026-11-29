import { CartItem } from './cart-item.model';

export interface CustomerDetails {
  fullName: string;
  mobile: string;
  email: string;
  address: string;
  instructions?: string;
}

export type OrderStatus =
  | 'Confirmed'
  | 'Preparing'
  | 'Ready'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export interface Order {
  orderId: string;
  items: CartItem[];
  customer: CustomerDetails;

  subTotal: number;
  gst: number;
  deliveryFee: number;
  grandTotal: number;

  paymentMethod: string;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
}