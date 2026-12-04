export interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images: string[];
  tags?: string[];
  reviews?: Review[];
  availabilityStatus?: string;
  warrantyInformation?: string;
  shippingInformation?: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating-desc' | 'title-asc';

export interface ProductQuery {
  q: string;
  category: string;
  sort: SortOption;
  page: number;
  limit: number;
}
