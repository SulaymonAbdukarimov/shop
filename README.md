# ShopNest — Angular E-commerce Demo

A modern e-commerce SPA built with **Angular 22**, **TypeScript**, **RxJS**, **Tailwind CSS v4** and **SCSS**, using the public [DummyJSON](https://dummyjson.com) REST API.

> 🔗 **Live demo:** _add your Vercel/Netlify link here_ · Demo login: `emilys` / `emilyspass`

![screenshot](./docs/screenshot.png)

## ✨ Features

- 🛍 Product catalog with **search (debounced)**, category filter, sorting and **pagination** — all synced to the URL
- 📄 Product details page with image gallery, tabs, reviews and related products
- 🛒 Shopping cart with quantity control, **promo codes** (`JUNIOR10`, `ANGULAR20`), free-shipping threshold — persisted in `localStorage`
- ❤️ Wishlist
- 🔐 JWT authentication (login, protected routes, `returnUrl` redirect, auto-logout on 401)
- 💳 3-step checkout with **reactive forms**, custom validators (UZ phone, Luhn card check, expiry date) and input masking
- 📦 Order history in user profile
- 🌙 Dark mode (system preference + toggle)
- ⚡ Skeleton loaders, global loading bar, toast notifications, 404 page
- 📱 Fully responsive, accessible (ARIA labels, keyboard friendly)

## 🧠 Angular concepts used

| Concept | Where |
|---|---|
| Standalone components, `input()`, `output()`, `@let`, control flow (`@if`, `@for`, `@switch`) | everywhere |
| Signals: `signal`, `computed`, `effect`, `linkedSignal` | `CartService`, `ProductDetail` |
| RxJS: `switchMap`, `debounceTime`, `distinctUntilChanged`, `forkJoin`, `shareReplay`, `retry`, `catchError`, `finalize` | `ProductList`, `Home`, `ProductService`, interceptors |
| RxJS ↔ Signals interop: `toSignal`, `toObservable`, `takeUntilDestroyed` | `ProductList`, `ProductDetail` |
| Functional HTTP interceptors + `HttpContextToken` | `core/interceptors` |
| Functional guards (`CanActivate`, `CanDeactivate`) and resolver | `core/guards`, `core/resolvers` |
| Lazy-loaded routes, route titles, `withComponentInputBinding` | `app.routes.ts` |
| Reactive forms (nested groups, dynamic enable/disable, custom validators) + template-driven form | `Checkout`, `Login`, `Cart` |
| Custom pipes & directives | `shared/pipes`, `shared/directives` |
| Content projection (`ng-content`) | `EmptyState` |
| `InjectionToken` for config | `core/config/api.config.ts` |
| Unit tests (Vitest) | `*.spec.ts` |

## 🗂 Project structure

```
src/app
├── core/          # singletons: services, interceptors, guards, models, config
├── shared/        # reusable UI: components, pipes, directives, validators
└── features/      # pages (lazy loaded): home, products, cart, checkout, auth, profile, wishlist
```

## 🚀 Getting started

```bash
npm install
npm start          # http://localhost:4200
npm test           # unit tests
npm run build      # production build
```

## 🛠 Tech stack

Angular 22 · TypeScript · RxJS · Tailwind CSS v4 · SCSS · Vitest · DummyJSON API
