import { Product } from './product.model';

/** Savatda butun Product emas, faqat kerakli maydonlar saqlanadi */
export type CartProduct = Pick<
  Product,
  'id' | 'title' | 'price' | 'discountPercentage' | 'thumbnail' | 'stock'
>;

export interface CartItem {
  product: CartProduct;
  quantity: number;
}
