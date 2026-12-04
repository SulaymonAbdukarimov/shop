import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, forkJoin, map, of, startWith } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { Icon } from '../../shared/components/icon/icon';
import { ProductCard } from '../../shared/components/product-card/product-card';
import { SkeletonCard } from '../../shared/components/skeleton-card/skeleton-card';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ProductCard, SkeletonCard, Icon],
  templateUrl: './home.html',
})
export class Home {
  private readonly productService = inject(ProductService);

  /** forkJoin — ikkala so'rov parallel ketadi va ikkalasi tugaganda bitta natija */
  protected readonly vm = toSignal(
    forkJoin({
      topRated: this.productService.getTopRated(8),
      categories: this.productService.getCategories().pipe(map((c) => c.slice(0, 10))),
    }).pipe(
      map((data) => ({ ...data, loading: false })),
      startWith({ topRated: [], categories: [], loading: true }),
      catchError(() => of({ topRated: [], categories: [], loading: false })),
    ),
    { requireSync: true },
  );

  protected readonly features = [
    { icon: 'truck', title: 'Bepul yetkazib berish', text: '$100 dan yuqori buyurtmalarga' },
    { icon: 'shield', title: 'Xavfsiz to‘lov', text: 'Karta ma’lumotlari himoyalangan' },
    { icon: 'check', title: 'Sifat kafolati', text: '30 kun ichida qaytarish' },
  ] as const;

  protected readonly skeletons = Array.from({ length: 8 });
}
