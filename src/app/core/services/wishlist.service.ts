import { computed, effect, Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { readStorage, writeStorage } from './storage';

const STORAGE_KEY = 'shopnest_wishlist';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private readonly _items = signal<Product[]>(readStorage<Product[]>(STORAGE_KEY, []));

  readonly items = this._items.asReadonly();
  readonly count = computed(() => this._items().length);
  private readonly ids = computed(() => new Set(this._items().map((p) => p.id)));

  constructor() {
    effect(() => writeStorage(STORAGE_KEY, this._items()));
  }

  has(id: number): boolean {
    return this.ids().has(id);
  }

  /** true — qo'shildi, false — olib tashlandi */
  toggle(product: Product): boolean {
    if (this.has(product.id)) {
      this._items.update((list) => list.filter((p) => p.id !== product.id));
      return false;
    }
    this._items.update((list) => [product, ...list]);
    return true;
  }
}
