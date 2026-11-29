import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { OrderService } from '../../core/services/order';
import { OrderStatus } from '../../shared/models/order.model';
import { FooterComponent } from '../../shared/components/footer/footer';
import { NavbarComponent } from '../../shared/components/navbar/navbar';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent, FooterComponent],
  selector: 'app-orders',
  styleUrl: './orders.css',
  templateUrl: './orders.html',
})
export class Orders {
  constructor(public orderService: OrderService) {}

  statusClass(status: OrderStatus): string {
    return `status-${status.toLowerCase().replace(/\s+/g, '-')}`;
  }
}
