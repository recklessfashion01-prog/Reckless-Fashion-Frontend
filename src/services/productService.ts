import { Product, ProductReview, Category, Collection } from '../types/product';
import { mockProducts } from '../data/mockProducts';
import { mockCategories } from '../data/mockCategories';
import { mockCollections } from '../data/mockCollections';
import { storage, STORAGE_KEYS, delay } from './api';

export const productService = {
  getProducts: async (): Promise<Product[]> => {
    await delay(150);
    return storage.get<Product[]>(STORAGE_KEYS.PRODUCTS, mockProducts);
  },

  getProductBySlug: async (slug: string): Promise<Product | undefined> => {
    await delay(100);
    const products = storage.get<Product[]>(STORAGE_KEYS.PRODUCTS, mockProducts);
    return products.find((p) => p.slug === slug || p.id === slug);
  },

  getProductById: async (id: string): Promise<Product | undefined> => {
    await delay(100);
    const products = storage.get<Product[]>(STORAGE_KEYS.PRODUCTS, mockProducts);
    return products.find((p) => p.id === id);
  },

  getCategories: async (): Promise<Category[]> => {
    await delay(100);
    return storage.get<Category[]>(STORAGE_KEYS.CATEGORIES, mockCategories);
  },

  getCollections: async (): Promise<Collection[]> => {
    await delay(100);
    return storage.get<Collection[]>(STORAGE_KEYS.COLLECTIONS, mockCollections);
  },

  getCollectionBySlug: async (slug: string): Promise<Collection | undefined> => {
    await delay(100);
    const collections = storage.get<Collection[]>(STORAGE_KEYS.COLLECTIONS, mockCollections);
    return collections.find((c) => c.slug === slug || c.id === slug);
  },

  submitReview: async (
    productId: string,
    orderId: string,
    review: Omit<ProductReview, 'id' | 'createdAt' | 'isApproved' | 'orderId'>
  ): Promise<ProductReview> => {
    await delay(300);
    const products = storage.get<Product[]>(STORAGE_KEYS.PRODUCTS, mockProducts);
    const productIndex = products.findIndex((p) => p.id === productId);

    if (productIndex === -1) {
      throw new Error('Product not found');
    }

    const newReview: ProductReview = {
      ...review,
      id: `rev-${Date.now()}`,
      orderId,
      createdAt: new Date().toISOString().split('T')[0],
      isApproved: true, // auto-approve for demo
    };

    const targetProduct = { ...products[productIndex] };
    const updatedReviews = [newReview, ...targetProduct.reviews];
    
    // Recalculate average rating
    const totalRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
    const newRating = Number((totalRating / updatedReviews.length).toFixed(1));

    targetProduct.reviews = updatedReviews;
    targetProduct.rating = newRating;
    targetProduct.reviewCount = updatedReviews.length;

    products[productIndex] = targetProduct;
    storage.set(STORAGE_KEYS.PRODUCTS, products);

    return newReview;
  },

  updateProduct: async (updatedProduct: Product): Promise<Product> => {
    await delay(200);
    const products = storage.get<Product[]>(STORAGE_KEYS.PRODUCTS, mockProducts);
    const index = products.findIndex((p) => p.id === updatedProduct.id);

    if (index !== -1) {
      products[index] = updatedProduct;
    } else {
      products.unshift(updatedProduct);
    }

    storage.set(STORAGE_KEYS.PRODUCTS, products);
    return updatedProduct;
  },

  deleteProduct: async (id: string): Promise<void> => {
    await delay(200);
    let products = storage.get<Product[]>(STORAGE_KEYS.PRODUCTS, mockProducts);
    products = products.filter((p) => p.id !== id);
    storage.set(STORAGE_KEYS.PRODUCTS, products);
  },

  updateVariantStock: async (productId: string, variantId: string, newStock: number): Promise<void> => {
    await delay(150);
    const products = storage.get<Product[]>(STORAGE_KEYS.PRODUCTS, mockProducts);
    const product = products.find((p) => p.id === productId);

    if (product) {
      const variant = product.variants.find((v) => v.id === variantId);
      if (variant) {
        variant.stock = Math.max(0, newStock);
        variant.isAvailable = variant.stock > 0;
        storage.set(STORAGE_KEYS.PRODUCTS, products);
      }
    }
  }
};
