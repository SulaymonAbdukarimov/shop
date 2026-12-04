import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { EmptyState } from '../../shared/components/empty-state/empty-state';
import { Icon } from '../../shared/components/icon/icon';
import { ImgFallbackDirective } from '../../shared/directives/img-fallback.directive';
import { DiscountPricePipe } from '../../shared/pipes/discount-price.pipe';

@Component({
  selector: 'app-cart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Promo kod uchun template-driven form (ngModel) — reactive formdan farqini ko'rsatish uchun
  imports: [
    RouterLink,
    CurrencyPipe,
    FormsModule,
    DiscountPricePipe,
    EmptyState,
    Icon,
    ImgFallbackDirective,
  ],
  templateUrl: './cart.html',
})
export class Cart {
  protected readonly cart = inject(CartService);
  private readonly toast = inject(ToastService);

  protected promoInput = '';
  protected readonly promoError = signal(false);

  applyPromo(): void {
    const ok = this.cart.applyPromo(this.promoInput);
    this.promoError.set(!ok);
    if (ok) {
      this.toast.success('Promo kod qo‘llandi!');
      this.promoInput = '';
    }
  }

  clearCart(): void {
    if (confirm('Savatni tozalaysizmi?')) this.cart.clear();
  }
}
