import { Injectable, signal } from '@angular/core';
import { Order, CustomerDetails } from '../../shared/models/order.model';
import { CartService } from './cart';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private orderList = signal<Order[]>([]);

  orders = this.orderList.asReadonly();

  constructor(private cartService: CartService) {}

  placeOrder(
    customer: CustomerDetails,
    paymentMethod: string
  ): Order {

    const order: Order = {
      orderId: 'JJ' + Date.now(),
      items: this.cartService.items().map(item => ({
        ...item
      })),
      customer,
      subTotal: this.cartService.subTotal(),
      gst: this.cartService.gst(),
      deliveryFee: this.cartService.deliveryFee(),
      grandTotal: this.cartService.grandTotal(),
      paymentMethod,
      status: 'Confirmed',
      createdAt: new Date()
    };

    this.orderList.update(orders => [order, ...orders]);

    this.cartService.clearCart();

    return order;
  }
}