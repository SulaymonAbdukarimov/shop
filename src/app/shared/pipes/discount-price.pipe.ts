import { Pipe, PipeTransform } from '@angular/core';
import { finalPrice } from '../../core/services/cart.service';

/** {{ product.price | discountPrice: product.discountPercentage | currency }} */
@Pipe({ name: 'discountPrice' })
export class DiscountPricePipe implements PipeTransform {
  transform(price: number, discountPercentage = 0): number {
    if (!discountPercentage || discountPercentage <= 0) return price;
    return finalPrice(price, discountPercentage);
  }
}
