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

  private readonly storageKey = 'jigri-junction-cart';

  private cartItems = signal<CartItem[]>(this.loadCart());

  items = this.cartItems.asReadonly();

  // Total number of individual food items
  cartCount = computed(() =>
    this.cartItems().reduce(
      (total, item) => total + item.quantity, 0
    )
  );

  // Food subtotal
  subTotal = computed(() =>
    this.cartItems().reduce(
      (total, item) => total + item.food.price * item.quantity, 0
    )
  );

  // Illustrative GST calculation: 5%
  gst = computed(() =>
    Math.round(this.subTotal() * 0.05 * 100) / 100
  );

  // Delivery fee: Free for orders of ₹299 or more
  deliveryFee = computed(() => {
    if (this.subTotal() === 0 || this.subTotal() >= 299) {
      return 0;
    }

    return 30;
  });

  // Final payable amount
  grandTotal = computed(() =>
    this.subTotal() + this.gst() + this.deliveryFee()
  );

  addToCart(food: FoodItem): void {
    this.cartItems.update(items => {
      const existing = items.find(
        item => item.food.id === food.id
      );

      if (existing) {
        return items.map(item =>
          item.food.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...items, { food, quantity: 1 }];
    });

    this.saveCart();
  }

  increaseQuantity(foodId: number): void {
    const item = this.cartItems().find(
      x => x.food.id === foodId
    );

    if (item) {
      this.updateQuantity(foodId, item.quantity + 1);
    }
  }

  decreaseQuantity(foodId: number): void {
    const item = this.cartItems().find(
      x => x.food.id === foodId
    );

    if (item) {
      this.updateQuantity(foodId, item.quantity - 1);
    }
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

    this.saveCart();
  }

  removeFromCart(foodId: number): void {
    this.cartItems.update(items =>
      items.filter(item => item.food.id !== foodId)
    );

    this.saveCart();
  }

  clearCart(): void {
    this.cartItems.set([]);
    this.saveCart();
  }

  private saveCart(): void {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.cartItems())
    );
  }

  private loadCart(): CartItem[] {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) as CartItem[] : [];
    } catch {
      return [];
    }
  }
}