import { Routes } from '@angular/router';

import { HomeComponent } from './features/home/home';
import { CartComponent } from './features/cart/cart';
import { CheckoutComponent } from './features/checkout/checkout';

export const routes: Routes = [

  {
    path: '',
    component: HomeComponent
  },

  {
    path: 'cart',
    component: CartComponent
  },

  {
    path: 'checkout',
    component: CheckoutComponent
  },

  {
    path: '**',
    redirectTo: ''
  }

];