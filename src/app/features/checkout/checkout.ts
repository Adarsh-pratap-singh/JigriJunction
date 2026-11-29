import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { NavbarComponent } from '../../shared/components/navbar/navbar';
import { FooterComponent } from '../../shared/components/footer/footer';

import { CartService } from '../../core/services/cart';
import { OrderService } from '../../core/services/order';
import { CustomerDetails, Order } from '../../shared/models/order.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    NavbarComponent,
    FooterComponent
  ],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class CheckoutComponent {

  customer: CustomerDetails = {
    fullName: '',
    mobile: '',
    email: '',
    address: '',
    instructions: ''
  };

  paymentMethod = 'Cash on Delivery';

  order: Order | null = null;

  constructor(
    public cartService: CartService,
    private orderService: OrderService
  ) {}

  placeOrder(): void {

    if (this.cartService.items().length === 0) {
      return;
    }

    this.order = this.orderService.placeOrder(
      this.customer,
      this.paymentMethod
    );
  }
}