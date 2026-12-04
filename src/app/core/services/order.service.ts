import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { API_URL } from '../config/api.config';
import { CartItem } from '../models/cart.model';
import { Order, PaymentMethod, ShippingInfo } from '../models/order.model';
import { AuthService } from './auth.service';
import { readStorage, writeStorage } from './storage';

const STORAGE_KEY = 'shopnest_orders';

interface PlaceOrderPayload {
  items: CartItem[];
  total: number;
  shipping: ShippingInfo;
  paymentMethod: PaymentMethod;
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(HttpClient);
  private readonly api = inject(API_URL);
  private readonly auth = inject(AuthService);

  private readonly _orders = signal<Order[]>(readStorage<Order[]>(STORAGE_KEY, []));

  /** Faqat joriy foydalanuvchining buyurtmalari */
  readonly myOrders = computed(() => {
    const userId = this.auth.user()?.id;
    return this._orders().filter((o) => o.userId === userId);
  });

  /**
   * DummyJSON /carts/add — "soxta" POST: serverda saqlanmaydi, lekin javob qaytaradi.
   * Shuning uchun buyurtmani o'zimiz localStorage'ga yozamiz.
   */
  placeOrder(payload: PlaceOrderPayload): Observable<Order> {
    const userId = this.auth.user()!.id;
    const body = {
      userId,
      products: payload.items.map((i) => ({ id: i.product.id, quantity: i.quantity })),
    };

    return this.http.post<{ id: number }>(`${this.api}/carts/add`, body).pipe(
      map((res) => ({
        id: `SN-${res.id}-${Date.now().toString(36).toUpperCase()}`,
        userId,
        items: payload.items,
        total: payload.total,
        paymentMethod: payload.paymentMethod,
        shipping: payload.shipping,
        status: 'processing' as const,
        createdAt: new Date().toISOString(),
      })),
      tap((order) => {
        this._orders.update((list) => [order, ...list]);
        writeStorage(STORAGE_KEY, this._orders());
      }),
    );
  }
}
