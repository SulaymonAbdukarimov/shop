import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  map,
  of,
  startWith,
  switchMap,
} from 'rxjs';
import { ProductQuery, ProductsResponse, SortOption } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product.service';
import { EmptyState } from '../../../shared/components/empty-state/empty-state';
import { Icon } from '../../../shared/components/icon/icon';
import { Pagination } from '../../../shared/components/pagination/pagination';
import { ProductCard } from '../../../shared/components/product-card/product-card';
import { SkeletonCard } from '../../../shared/components/skeleton-card/skeleton-card';

interface ListState {
  loading: boolean;
  error: boolean;
  data: ProductsResponse | null;
}

const PAGE_SIZE = 12;

@Component({
  selector: 'app-product-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, ProductCard, SkeletonCard, Pagination, EmptyState, Icon],
  templateUrl: './product-list.html',
})
export class ProductList {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);

  protected readonly sortOptions: { value: SortOption; label: string }[] = [
    { value: 'default', label: 'Standart' },
    { value: 'price-asc', label: 'Narx: arzondan' },
    { value: 'price-desc', label: 'Narx: qimmatdan' },
    { value: 'rating-desc', label: 'Reyting bo‘yicha' },
    { value: 'title-asc', label: 'Nomi (A-Z)' },
  ];

  protected readonly categories = toSignal(this.productService.getCategories(), {
    initialValue: [],
  });

  /** URL query params — yagona "haqiqat manbai". Sahifani yangilasangiz ham filtrlar saqlanadi */
  protected readonly query = toSignal(this.route.queryParamMap.pipe(map(toQuery)), {
    requireSync: true,
  });

  protected readonly searchControl = new FormControl(this.query().q, { nonNullable: true });

  /** switchMap — yangi filtr kelsa eski so'rov bekor qilinadi (race condition yo'q) */
  protected readonly state = toSignal(
    this.route.queryParamMap.pipe(
      map(toQuery),
      distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b)),
      switchMap((q) =>
        this.productService.getProducts(q).pipe(
          map((data): ListState => ({ loading: false, error: false, data })),
          startWith<ListState>({ loading: true, error: false, data: null }),
          catchError(() => of<ListState>({ loading: false, error: true, data: null })),
        ),
      ),
    ),
    { initialValue: { loading: true, error: false, data: null } as ListState },
  );

  protected readonly activeCategoryName = computed(
    () => this.categories().find((c) => c.slug === this.query().category)?.name ?? '',
  );
  protected readonly skeletons = Array.from({ length: PAGE_SIZE });

  constructor() {
    // Qidiruv: har harfda emas, 400ms to'xtagandan keyin so'rov yuboriladi
    this.searchControl.valueChanges
      .pipe(
        map((v) => v.trim()),
        debounceTime(400),
        distinctUntilChanged(),
        takeUntilDestroyed(),
      )
      .subscribe((q) => this.updateQuery({ q, category: q ? '' : this.query().category, page: 1 }));
  }

  protected updateQuery(patch: Partial<ProductQuery>): void {
    const next = { ...this.query(), ...patch };
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: next.q || null,
        category: next.category || null,
        sort: next.sort === 'default' ? null : next.sort,
        page: next.page > 1 ? next.page : null,
      },
    });
  }

  protected selectCategory(slug: string): void {
    this.searchControl.setValue('', { emitEvent: false });
    this.updateQuery({ category: slug, q: '', page: 1 });
  }

  protected changePage(page: number): void {
    this.updateQuery({ page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected resetFilters(): void {
    this.searchControl.setValue('', { emitEvent: false });
    this.router.navigate([], { relativeTo: this.route });
  }
}

function toQuery(params: ParamMap): ProductQuery {
  return {
    q: params.get('q') ?? '',
    category: params.get('category') ?? '',
    sort: (params.get('sort') as SortOption) ?? 'default',
    page: Math.max(1, Number(params.get('page')) || 1),
    limit: PAGE_SIZE,
  };
}
