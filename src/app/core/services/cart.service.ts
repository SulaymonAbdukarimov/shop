import { computed, effect, Injectable, signal } from '@angular/core';
import { CartItem, CartProduct } from '../models/cart.model';
import { readStorage, writeStorage } from './storage';

const STORAGE_KEY = 'shopnest_cart';
export const PROMO_CODES: Record<string, number> = { JUNIOR10: 10, ANGULAR20: 20 };
const FREE_SHIPPING_FROM = 100;
const SHIPPING_PRICE = 9.99;

/** Chegirmadan keyingi narx (ham pipe, ham servisda ishlatiladi) */
export function finalPrice(price: number, discount: number): number {
  return Math.round(price * (1 - discount / 100) * 100) / 100;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CartItem[]>(readStorage<CartItem[]>(STORAGE_KEY, []));
  private readonly _promo = signal<string | null>(null);

  readonly items = this._items.asReadonly();
  readonly promoCode = this._promo.asReadonly();

  readonly count = computed(() => this._items().reduce((sum, i) => sum + i.quantity, 0));
  readonly isEmpty = computed(() => this._items().length === 0);

  readonly subtotal = computed(() =>
    round(
      this._items().reduce(
        (sum, i) => sum + finalPrice(i.product.price, i.product.discountPercentage) * i.quantity,
        0,
      ),
    ),
  );
  readonly promoDiscount = computed(() => {
    const code = this._promo();
    return code ? round((this.subtotal() * PROMO_CODES[code]) / 100) : 0;
  });
  readonly shipping = computed(() =>
    this.isEmpty() || this.subtotal() >= FREE_SHIPPING_FROM ? 0 : SHIPPING_PRICE,
  );
  readonly total = computed(() => round(this.subtotal() - this.promoDiscount() + this.shipping()));

  constructor() {
    // Har o'zgarishda savatni localStorage'ga yozamiz
    effect(() => writeStorage(STORAGE_KEY, this._items()));
  }

  add(product: CartProduct, quantity = 1): void {
    this._items.update((items) => {
      const existing = items.find((i) => i.product.id === product.id);
      if (existing) {
        return items.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: Math.min(i.quantity + quantity, product.stock) }
            : i,
        );
      }
      const p: CartProduct = {
        id: product.id,
        title: product.title,
        price: product.price,
        discountPercentage: product.discountPercentage,
        thumbnail: product.thumbnail,
        stock: product.stock,
      };
      return [...items, { product: p, quantity: Math.min(quantity, product.stock) }];
    });
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) return this.remove(productId);
    this._items.update((items) =>
      items.map((i) =>
        i.product.id === productId ? { ...i, quantity: Math.min(quantity, i.product.stock) } : i,
      ),
    );
  }

  remove(productId: number): void {
    this._items.update((items) => items.filter((i) => i.product.id !== productId));
  }

  /** true qaytarsa — kod qabul qilindi */
  applyPromo(code: string): boolean {
    const normalized = code.trim().toUpperCase();
    if (!(normalized in PROMO_CODES)) return false;
    this._promo.set(normalized);
    return true;
  }

  removePromo(): void {
    this._promo.set(null);
  }

  clear(): void {
    this._items.set([]);
    this._promo.set(null);
  }
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}
