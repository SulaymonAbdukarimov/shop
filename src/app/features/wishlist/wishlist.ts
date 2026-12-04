import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WishlistService } from '../../core/services/wishlist.service';
import { EmptyState } from '../../shared/components/empty-state/empty-state';
import { ProductCard } from '../../shared/components/product-card/product-card';

@Component({
  selector: 'app-wishlist',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ProductCard, EmptyState],
  template: `
    <div class="container-page py-8">
      <h1 class="text-3xl font-bold">Sevimlilar</h1>
      <div class="mt-8">
        @if (wishlist.count()) {
          <div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            @for (p of wishlist.items(); track p.id) {
              <app-product-card [product]="p" />
            }
          </div>
        } @else {
          <app-empty-state
            icon="heart"
            title="Sevimlilar ro‘yxati bo‘sh"
            description="Mahsulotdagi ❤ tugmasini bosing — u shu yerda saqlanadi."
          >
            <a routerLink="/products" class="btn-primary">Mahsulotlar</a>
          </app-empty-state>
        }
      </div>
    </div>
  `,
})
export class Wishlist {
  protected readonly wishlist = inject(WishlistService);
}
