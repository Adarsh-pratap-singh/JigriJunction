import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { NavbarComponent } from '../../shared/components/navbar/navbar';
import { FooterComponent } from '../../shared/components/footer/footer';
import { CartService } from '../../core/services/cart';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    NavbarComponent,
    FooterComponent
  ],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent {

  constructor(public cartService: CartService) {}

  increaseQuantity(foodId: number): void {
    this.cartService.increaseQuantity(foodId);
  }

  decreaseQuantity(foodId: number): void {
    this.cartService.decreaseQuantity(foodId);
  }

  removeItem(foodId: number): void {
    this.cartService.removeFromCart(foodId);
  }
}