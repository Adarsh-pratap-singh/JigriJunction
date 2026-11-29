import { CartItem } from '../../core/services/cart';

export interface CustomerDetails {
  fullName: string;
  mobile: string;
  email: string;
  address: string;
  instructions?: string;
}

export interface Order {
  orderId: string;
  items: CartItem[];
  customer: CustomerDetails;
  subTotal: number;
  gst: number;
  deliveryFee: number;
  grandTotal: number;
  paymentMethod: string;
  status: string;
  createdAt: Date;
}