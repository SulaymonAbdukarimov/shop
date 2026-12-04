import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

/** Sahifa ochilishidan OLDIN mahsulotni yuklaydi. Topilmasa 404 sahifaga yuboradi */
export const productResolver: ResolveFn<Product> = (route) => {
  const router = inject(Router);
  const id = Number(route.paramMap.get('id'));

  return inject(ProductService)
    .getProduct(id)
    .pipe(catchError(() => of(new RedirectCommand(router.parseUrl('/not-found')))));
};
