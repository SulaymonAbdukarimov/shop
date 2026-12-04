import { HttpClient, HttpContext, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, shareReplay } from 'rxjs';
import { API_URL } from '../config/api.config';
import { SKIP_LOADING } from '../interceptors/loading.interceptor';
import {
  Category,
  Product,
  ProductQuery,
  ProductsResponse,
  SortOption,
} from '../models/product.model';

const SORT_MAP: Record<SortOption, { sortBy?: string; order?: 'asc' | 'desc' }> = {
  default: {},
  'price-asc': { sortBy: 'price', order: 'asc' },
  'price-desc': { sortBy: 'price', order: 'desc' },
  'rating-desc': { sortBy: 'rating', order: 'desc' },
  'title-asc': { sortBy: 'title', order: 'asc' },
};

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly api = inject(API_URL);

  /** Kategoriyalar kam o'zgaradi — shareReplay bilan keshlaymiz (1 marta so'rov) */
  private readonly categories$ = this.http
    .get<Category[]>(`${this.api}/products/categories`)
    .pipe(shareReplay({ bufferSize: 1, refCount: false }));

  getProducts(query: ProductQuery): Observable<ProductsResponse> {
    const { sortBy, order } = SORT_MAP[query.sort];
    let params = new HttpParams()
      .set('limit', query.limit)
      .set('skip', (query.page - 1) * query.limit)
      .set('select', 'title,price,discountPercentage,rating,stock,thumbnail,category,brand');

    if (sortBy && order) params = params.set('sortBy', sortBy).set('order', order);

    // DummyJSON'da qidiruv va kategoriya alohida endpoint
    let url = `${this.api}/products`;
    if (query.q) {
      url = `${this.api}/products/search`;
      params = params.set('q', query.q);
    } else if (query.category) {
      url = `${this.api}/products/category/${query.category}`;
    }

    // Qidiruvda global loader chiqmasin — HttpContext orqali interceptorga signal beramiz
    const context = new HttpContext().set(SKIP_LOADING, true);
    return this.http.get<ProductsResponse>(url, { params, context });
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.api}/products/${id}`);
  }

  getTopRated(limit = 8): Observable<Product[]> {
    const params = new HttpParams()
      .set('limit', limit)
      .set('sortBy', 'rating')
      .set('order', 'desc');
    return this.http
      .get<ProductsResponse>(`${this.api}/products`, { params })
      .pipe(map((res) => res.products));
  }

  getByCategory(slug: string, excludeId?: number, limit = 4): Observable<Product[]> {
    return this.http
      .get<ProductsResponse>(`${this.api}/products/category/${slug}`, {
        params: { limit: limit + 1 },
      })
      .pipe(map((res) => res.products.filter((p) => p.id !== excludeId).slice(0, limit)));
  }

  getCategories(): Observable<Category[]> {
    return this.categories$;
  }
}
