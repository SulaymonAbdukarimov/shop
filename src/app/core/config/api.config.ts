import { InjectionToken } from '@angular/core';

/** Asosiy API manzili. InjectionToken orqali beriladi — testlarda oson almashtiriladi. */
export const API_URL = new InjectionToken<string>('API_URL', {
  providedIn: 'root',
  factory: () => 'https://dummyjson.com',
});

/** Test uchun DummyJSON foydalanuvchisi */
export const DEMO_CREDENTIALS = { username: 'emilys', password: 'emilyspass' } as const;
