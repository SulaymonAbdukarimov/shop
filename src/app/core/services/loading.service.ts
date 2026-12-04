import { computed, Injectable, signal } from '@angular/core';

/** Bir nechta parallel so'rov bo'lsa ham to'g'ri ishlashi uchun hisoblagich ishlatamiz */
@Injectable({ providedIn: 'root' })
export class LoadingService {
  private readonly active = signal(0);
  readonly isLoading = computed(() => this.active() > 0);

  start(): void {
    this.active.update((n) => n + 1);
  }

  stop(): void {
    this.active.update((n) => Math.max(0, n - 1));
  }
}
