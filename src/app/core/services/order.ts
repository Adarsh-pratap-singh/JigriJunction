import { Injectable, signal, computed } from '@angular/core';

import { CartService } from './cart';

import {
  Order,
  OrderStatus,
  CustomerDetails
} from '../../shared/models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private readonly storageKey = 'jigri-junction-orders';

  private orderList = signal<Order[]>(this.loadOrders());

  // Read-only order list
  orders = this.orderList.asReadonly();

  // Total number of orders
  totalOrders = computed(() => this.orderList().length);

  constructor(private cartService: CartService) {}

  // Place a new order
  placeOrder(
    customer: CustomerDetails,
    paymentMethod: string
  ): Order {

    const now = new Date();

    const order: Order = {
      orderId: 'JJ' + Date.now(),

      items: this.cartService.items().map(item => ({
        food: { ...item.food },
        quantity: item.quantity
      })),

      customer: { ...customer },

      subTotal: this.cartService.subTotal(),
      gst: this.cartService.gst(),
      deliveryFee: this.cartService.deliveryFee(),
      grandTotal: this.cartService.grandTotal(),

      paymentMethod,
      status: 'Confirmed',

      createdAt: now,
      updatedAt: now
    };

    this.orderList.update(orders => [order, ...orders]);

    this.saveOrders();

    // Clear cart after successful order creation
    this.cartService.clearCart();

    return order;
  }

  // Get order using order ID
  getOrderById(orderId: string): Order | undefined {
    return this.orderList().find(
      order => order.orderId === orderId
    );
  }

  // Update order status (used by admin)
  updateOrderStatus(
    orderId: string,
    status: OrderStatus
  ): void {

    this.orderList.update(orders =>
      orders.map(order =>
        order.orderId === orderId
          ? {
              ...order,
              status,
              updatedAt: new Date()
            }
          : order
      )
    );

    this.saveOrders();
  }

  // Delete an order
  deleteOrder(orderId: string): void {

    this.orderList.update(orders =>
      orders.filter(order => order.orderId !== orderId)
    );

    this.saveOrders();
  }

  // Save orders in browser storage
  private saveOrders(): void {

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.orderList())
    );
  }

  // Load previously saved orders
  private loadOrders(): Order[] {

    try {
      const storedOrders = localStorage.getItem(this.storageKey);

      if (!storedOrders) {
        return [];
      }

      const orders: Order[] = JSON.parse(storedOrders);

      // Convert stored date strings back into Date objects
      return orders.map(order => ({
        ...order,
        createdAt: new Date(order.createdAt),
        updatedAt: new Date(order.updatedAt)
      }));

    } catch (error) {

      console.error('Unable to load saved orders:', error);

      return [];
    }
  }
}