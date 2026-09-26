export type ProductSize = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface ProductColor {
  name: string;
  hex: string;
  code: string; // e.g. 'BLK', 'WHT', 'VGRY', 'ACID'
}

export interface ProductVariant {
  id: string;
  color: string; // color name e.g. 'Washed Black'
  colorHex: string;
  size: ProductSize;
  sku: string;
  stock: number;
  priceOverride?: number;
  isAvailable: boolean;
}

export interface ProductReview {
  id: string;
  orderId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number; // 1 to 5
  title: string;
  comment: string;
  createdAt: string;
  verifiedPurchase: boolean;
  images?: string[];
  fitFeedback?: 'Runs Small' | 'True to Size' | 'Runs Large';
  isApproved: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline?: string;
  category: string; // 'T-Shirts' | 'Hoodies' | 'Pants' | 'Jackets' | 'Accessories'
  collection: string; // 'DROP 01' | 'DROP 02' | 'Summer Drop' | 'Winter Drop' | 'Limited Edition'
  price: number; // in EGP
  salePrice?: number; // optional discount price
  isNewArrival: boolean;
  isBestSeller: boolean;
  isActive: boolean;
  description: string;
  material: string;
  careInstructions: string[];
  fitDetails: string;
  images: string[];
  videoUrl?: string;
  colors: ProductColor[];
  sizes: ProductSize[];
  variants: ProductVariant[];
  reviews: ProductReview[];
  rating: number;
  reviewCount: number;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  itemCount: number;
  isActive: boolean;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  bannerImage: string;
  heroImage: string;
  releaseDate: string;
  isActive: boolean;
  itemCount: number;
}
