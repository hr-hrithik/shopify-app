export enum StockStatus {
  InStock = 'in_stock',
  OutOfStock = 'out_of_stock',
  Preorder = 'preorder',
}

export interface Price {
  current: number;
  original: number;
  currency: string; // ISO 4217 code
  discount_amount?: number;
  discount_percent?: number | null;
}

export interface Image {
  caption?: string | null;
  url: string;
}

export interface ProductInfo {
  id: string; // UUID
  source: string;
  source_id: string;
  source_url: string;
  standard_category: string; // Assuming ProductInfoStandardCategory is a string enum or type
  category: string;
  master_category?: string | null;
  sub_category?: string | null;
  brand: string;
  title: string;
  description?: string | null;
  materials?: string[] | null;
  patterns?: string[] | null;
  styles?: string[] | null;
  sizes?: string[] | null;
  colors?: string[] | null;
  gender: 'Male' | 'Female' | 'Unisex';
  images: Image[];
  price: Price;
  avg_reviews_rating?: number | null;
  total_reviews?: number | null;
  score: number;
}
