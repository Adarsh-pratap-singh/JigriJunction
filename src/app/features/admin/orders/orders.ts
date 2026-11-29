import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { OrderService } from '../../../core/services/order';
import { OrderStatus } from '../../../shared/models/order.model';
import { FooterComponent } from '../../../shared/components/footer/footer';
import { NavbarComponent } from '../../../shared/components/navbar/navbar';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent, FooterComponent],
  selector: 'app-orders',
  styleUrl: './orders.css',
  templateUrl: './orders.html',
})
export class Orders {
  readonly statusOptions: OrderStatus[] = [
    'Confirmed',
    'Preparing',
    'Ready',
    'Out for Delivery',
    'Delivered',
    'Cancelled',
  ];

  constructor(public orderService: OrderService) {}

  get activeOrders(): number {
    return this.orderService.orders().filter(order =>
      order.status !== 'Delivered' && order.status !== 'Cancelled'
    ).length;
  }

  get deliveredOrders(): number {
    return this.orderService.orders().filter(order => order.status === 'Delivered').length;
  }

  updateStatus(orderId: string, event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    if (this.statusOptions.includes(value as OrderStatus)) {
      this.orderService.updateOrderStatus(orderId, value as OrderStatus);
    }
  }
}
