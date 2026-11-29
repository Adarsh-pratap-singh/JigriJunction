import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NavbarComponent } from '../../shared/components/navbar/navbar';
import { FooterComponent } from '../../shared/components/footer/footer';

import { FoodItem } from '../../shared/models/food-item.model';
import { CartService } from '../../core/services/cart';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    FooterComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {

  constructor(public cartService: CartService) {}

  searchTerm = '';

  selectedCategory = 'All';

  categories = [
    'All',
    'Burgers',
    'Pizza',
    'Chinese',
    'Snacks',
    'Drinks'
  ];

  foodItems: FoodItem[] = [
    {
      id: 1,
      name: 'Classic Cheese Burger',
      description: 'Juicy burger with cheese and fresh vegetables.',
      price: 149,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700',
      category: 'Burgers',
      isVeg: false,
      rating: 4.8,
      badge: 'Bestseller'
    },
    {
      id: 2,
      name: 'Margherita Pizza',
      description: 'Classic pizza with mozzarella and fresh basil.',
      price: 199,
      image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700',
      category: 'Pizza',
      isVeg: true,
      rating: 4.7
    },
    {
      id: 3,
      name: 'Veg Hakka Noodles',
      description: 'Street-style noodles with fresh vegetables.',
      price: 129,
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=700',
      category: 'Chinese',
      isVeg: true,
      rating: 4.9,
      badge: 'Popular'
    },
    {
      id: 4,
      name: 'Chicken Momos',
      description: 'Steamed momos served with spicy red chutney.',
      price: 119,
      image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=700',
      category: 'Chinese',
      isVeg: false,
      rating: 4.6
    },
    {
      id: 5,
      name: 'French Fries',
      description: 'Crispy golden fries with special seasoning.',
      price: 89,
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700',
      category: 'Snacks',
      isVeg: true,
      rating: 4.5
    },
    {
      id: 6,
      name: 'Cold Coffee',
      description: 'Chilled creamy coffee with chocolate flavour.',
      price: 99,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700',
      category: 'Drinks',
      isVeg: true,
      rating: 4.7
    }
  ];

  get filteredFoods(): FoodItem[] {
    return this.foodItems.filter(food => {

      const matchesCategory =
        this.selectedCategory === 'All' ||
        food.category === this.selectedCategory;

      const matchesSearch =
        food.name.toLowerCase().includes(
          this.searchTerm.toLowerCase()
        );

      return matchesCategory && matchesSearch;
    });
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
  }

  onSearch(event: Event): void {
    this.searchTerm =
      (event.target as HTMLInputElement).value;
  }

  addToCart(food: FoodItem): void {
    this.cartService.addToCart(food);
  }
}