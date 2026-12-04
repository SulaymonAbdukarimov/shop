import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { ToastService } from '../../../core/services/toast.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { Product } from '../../../core/models/product.model';
import { ImgFallbackDirective } from '../../directives/img-fallback.directive';
import { DiscountPricePipe } from '../../pipes/discount-price.pipe';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { Icon } from '../icon/icon';
import { RatingStars } from '../rating-stars/rating-stars';

@Component({
  selector: 'app-product-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    CurrencyPipe,
    DecimalPipe,
    DiscountPricePipe,
    TruncatePipe,
    RatingStars,
    Icon,
    ImgFallbackDirective,
  ],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  private readonly cart = inject(CartService);
  private readonly toast = inject(ToastService);
  protected readonly wishlist = inject(WishlistService);

  readonly product = input.required<Product>();

  addToCart(): void {
    this.cart.add(this.product());
    this.toast.success(`"${this.product().title}" savatga qo'shildi`);
  }

  toggleWishlist(): void {
    const added = this.wishlist.toggle(this.product());
    this.toast.show(added ? 'Sevimlilarga qo‘shildi' : 'Sevimlilardan olib tashlandi', 'info');
  }
}
