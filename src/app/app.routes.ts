import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth.guard';
import { unsavedChangesGuard } from './core/guards/unsaved-changes.guard';
import { productResolver } from './core/resolvers/product.resolver';

/** Har bir sahifa lazy-load qilinadi: alohida JS chunk bo'lib, kerak bo'lganda yuklanadi */
export const routes: Routes = [
  {
    path: '',
    title: 'ShopNest — Bosh sahifa',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'products',
    title: 'Mahsulotlar',
    loadComponent: () =>
      import('./features/products/product-list/product-list').then((m) => m.ProductList),
  },
  {
    path: 'products/:id',
    title: (route) => `Mahsulot #${route.paramMap.get('id')}`,
    resolve: { product: productResolver },
    loadComponent: () =>
      import('./features/products/product-detail/product-detail').then((m) => m.ProductDetail),
  },
  {
    path: 'cart',
    title: 'Savat',
    loadComponent: () => import('./features/cart/cart').then((m) => m.Cart),
  },
  {
    path: 'wishlist',
    title: 'Sevimlilar',
    loadComponent: () => import('./features/wishlist/wishlist').then((m) => m.Wishlist),
  },
  {
    path: 'checkout',
    title: 'Rasmiylashtirish',
    canActivate: [authGuard],
    canDeactivate: [unsavedChangesGuard],
    loadComponent: () => import('./features/checkout/checkout').then((m) => m.Checkout),
  },
  {
    path: 'login',
    title: 'Kirish',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/login').then((m) => m.Login),
  },
  {
    path: 'profile',
    title: 'Profil',
    canActivate: [authGuard],
    loadComponent: () => import('./features/profile/profile').then((m) => m.Profile),
  },
  {
    path: 'not-found',
    title: '404',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
  { path: '**', redirectTo: 'not-found' },
];
