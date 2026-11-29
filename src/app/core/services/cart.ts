import { Injectable, computed, signal } from '@angular/core';
import { FoodItem } from '../../shared/models/food-item.model';

export interface CartItem {
  food: FoodItem;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItems = signal<CartItem[]>([]);

  items = this.cartItems.asReadonly();

  cartCount = computed(() =>
    this.cartItems().reduce((total, item) => total + item.quantity, 0)
  );

  cartTotal = computed(() =>
    this.cartItems().reduce(
      (total, item) => total + item.food.price * item.quantity,
      0
    )
  );

  addToCart(food: FoodItem): void {
    this.cartItems.update(items => {
      const existing = items.find(item => item.food.id === food.id);

      if (existing) {
        return items.map(item =>
          item.food.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...items, { food, quantity: 1 }];
    });
  }

  removeFromCart(foodId: number): void {
    this.cartItems.update(items =>
      items.filter(item => item.food.id !== foodId)
    );
  }

  updateQuantity(foodId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(foodId);
      return;
    }

    this.cartItems.update(items =>
      items.map(item =>
        item.food.id === foodId
          ? { ...item, quantity }
          : item
      )
    );
  }

  clearCart(): void {
    this.cartItems.set([]);
  }
}