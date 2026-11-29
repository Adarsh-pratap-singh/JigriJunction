import { Routes } from '@angular/router';

import { HomeComponent } from './features/home/home';
import { CartComponent } from './features/cart/cart';
import { CheckoutComponent } from './features/checkout/checkout';
import { Orders as OrdersComponent } from './features/orders/orders';
import { OrderDetails as OrderDetailsComponent } from './features/order-details/order-details';
import { Orders as AdminOrdersComponent } from './features/admin/orders/orders';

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
  // Customer order history
  { path: 'orders', component: OrdersComponent },

  // Individual order details
  { path: 'orders/:id', component: OrderDetailsComponent },

  // Admin order management
  { path: 'admin/orders', component: AdminOrdersComponent },


  {
    path: '**',
    redirectTo: ''
  }

];