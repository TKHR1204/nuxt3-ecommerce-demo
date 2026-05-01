export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  stock: number;
  rating: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type SortKey = 'price-asc' | 'price-desc' | 'rating-desc' | 'name-asc';
