import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { API_URL } from '../config/api.config';
import { AuthUser, LoginRequest, UserProfile } from '../models/user.model';
import { readStorage, writeStorage } from './storage';

const STORAGE_KEY = 'shopnest_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly api = inject(API_URL);

  private readonly _user = signal<AuthUser | null>(readStorage<AuthUser | null>(STORAGE_KEY, null));

  readonly user = this._user.asReadonly();
  readonly isLoggedIn = computed(() => this._user() !== null);
  readonly fullName = computed(() => {
    const u = this._user();
    return u ? `${u.firstName} ${u.lastName}` : '';
  });

  get token(): string | null {
    return this._user()?.accessToken ?? null;
  }

  login(credentials: LoginRequest): Observable<AuthUser> {
    return this.http
      .post<AuthUser>(`${this.api}/auth/login`, { ...credentials, expiresInMins: 60 })
      .pipe(
        tap((user) => {
          this._user.set(user);
          writeStorage(STORAGE_KEY, user);
        }),
      );
  }

  /** Token bilan himoyalangan endpoint — authInterceptor ishlayotganini ko'rsatadi */
  getProfile(): Observable<UserProfile> {
    return this.http.get<UserProfile>(`${this.api}/auth/me`);
  }

  logout(redirect = true): void {
    this._user.set(null);
    localStorage.removeItem(STORAGE_KEY);
    if (redirect) this.router.navigate(['/login']);
  }
}
