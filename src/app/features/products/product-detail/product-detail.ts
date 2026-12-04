import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { ProductService } from '../../../core/services/product.service';
import { ToastService } from '../../../core/services/toast.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { ImgFallbackDirective } from '../../../shared/directives/img-fallback.directive';
import { Icon } from '../../../shared/components/icon/icon';
import { ProductCard } from '../../../shared/components/product-card/product-card';
import { RatingStars } from '../../../shared/components/rating-stars/rating-stars';
import { DiscountPricePipe } from '../../../shared/pipes/discount-price.pipe';

type Tab = 'description' | 'reviews' | 'shipping';

@Component({
  selector: 'app-product-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    CurrencyPipe,
    DecimalPipe,
    DatePipe,
    DiscountPricePipe,
    RatingStars,
    Icon,
    ProductCard,
    ImgFallbackDirective,
  ],
  templateUrl: './product-detail.html',
})
export class ProductDetail {
  private readonly cart = inject(CartService);
  private readonly toast = inject(ToastService);
  private readonly productService = inject(ProductService);
  protected readonly wishlist = inject(WishlistService);

  /** Resolver natijasi — withComponentInputBinding() tufayli input sifatida keladi */
  readonly product = input.required<Product>();

  /** linkedSignal: mahsulot almashsa (related bosilganda) avtomatik birinchi rasmga qaytadi */
  protected readonly selectedImage = linkedSignal(
    () => this.product().images[0] ?? this.product().thumbnail,
  );
  protected readonly quantity = linkedSignal({ source: this.product, computation: () => 1 });
  protected readonly activeTab = signal<Tab>('description');

  protected readonly inCart = computed(
    () => this.cart.items().find((i) => i.product.id === this.product().id)?.quantity ?? 0,
  );

  protected readonly related = toSignal(
    toObservable(this.product).pipe(
      switchMap((p) => this.productService.getByCategory(p.category, p.id)),
    ),
    { initialValue: [] as Product[] },
  );

  protected readonly tabs: { id: Tab; label: string }[] = [
    { id: 'description', label: 'Tavsif' },
    { id: 'reviews', label: 'Sharhlar' },
    { id: 'shipping', label: 'Yetkazish' },
  ];

  changeQty(delta: number): void {
    this.quantity.update((q) => Math.min(Math.max(1, q + delta), this.product().stock));
  }

  addToCart(): void {
    this.cart.add(this.product(), this.quantity());
    this.toast.success(`${this.quantity()} ta "${this.product().title}" savatga qo'shildi`);
  }
}
