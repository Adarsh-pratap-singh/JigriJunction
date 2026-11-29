import { CommonModule } from '@angular/common';
import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { OrderService } from '../../core/services/order';
import { Order, OrderStatus } from '../../shared/models/order.model';
import { FooterComponent } from '../../shared/components/footer/footer';
import { NavbarComponent } from '../../shared/components/navbar/navbar';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent, FooterComponent],
  selector: 'app-order-details',
  styleUrl: './order-details.css',
  templateUrl: './order-details.html',
})
export class OrderDetails implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  readonly trackingStatuses: OrderStatus[] = [
    'Confirmed',
    'Preparing',
    'Ready',
    'Out for Delivery',
    'Delivered',
  ];

  order: Order | undefined;

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService,
  ) {}

  ngOnInit(): void {
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        const orderId = params.get('id');
        this.order = orderId ? this.orderService.getOrderById(orderId) : undefined;
      });
  }

  get currentStepIndex(): number {
    return this.order ? this.trackingStatuses.indexOf(this.order.status) : -1;
  }
}
