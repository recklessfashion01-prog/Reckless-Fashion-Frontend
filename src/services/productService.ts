import { Product, ProductReview, Category, Collection } from '../types/product';
import { apiFetch } from './api';

export const productService = {
  getProducts: async (filters?: {
    category?: string;
    collection?: string;
    search?: string;
    sort?: string;
    isNewArrival?: boolean;
    isBestSeller?: boolean;
    isActive?: boolean;
  }): Promise<Product[]> => {
    const query = new URLSearchParams();
    if (filters?.category && filters.category !== 'all') query.append('category', filters.category);
    if (filters?.collection && filters.collection !== 'all') query.append('collection', filters.collection);
    if (filters?.search) query.append('search', filters.search);
    if (filters?.sort) query.append('sort', filters.sort);
    if (filters?.isNewArrival) query.append('isNewArrival', 'true');
    if (filters?.isBestSeller) query.append('isBestSeller', 'true');
    if (filters?.isActive !== undefined) query.append('isActive', String(filters.isActive));

    const qs = query.toString();
    return apiFetch<Product[]>(`/products${qs ? `?${qs}` : ''}`);
  },

  getProductBySlug: async (slug: string): Promise<Product | undefined> => {
    try {
      return await apiFetch<Product>(`/products/${encodeURIComponent(slug)}`);
    } catch {
      return undefined;
    }
  },

  getProductById: async (id: string): Promise<Product | undefined> => {
    try {
      return await apiFetch<Product>(`/products/${encodeURIComponent(id)}`);
    } catch {
      return undefined;
    }
  },

  getCategories: async (): Promise<Category[]> => {
    return apiFetch<Category[]>('/categories');
  },

  getCollections: async (): Promise<Collection[]> => {
    return apiFetch<Collection[]>('/collections');
  },

  getCollectionBySlug: async (slug: string): Promise<Collection | undefined> => {
    try {
      return await apiFetch<Collection>(`/collections/${encodeURIComponent(slug)}`);
    } catch {
      return undefined;
    }
  },

  submitReview: async (
    productId: string,
    orderId: string,
    review: Omit<ProductReview, 'id' | 'createdAt' | 'isApproved' | 'orderId'>
  ): Promise<ProductReview> => {
    return apiFetch<ProductReview>(`/products/${encodeURIComponent(productId)}/reviews`, {
      method: 'POST',
      body: JSON.stringify({
        orderId,
        userId: review.userId,
        userName: review.userName,
        userAvatar: review.userAvatar,
        rating: review.rating,
        title: review.title,
        comment: review.comment,
        verifiedPurchase: review.verifiedPurchase,
        fitFeedback: review.fitFeedback,
        images: review.images,
      }),
    });
  },

  updateProduct: async (updatedProduct: Product): Promise<Product> => {
    if (updatedProduct.id && !updatedProduct.id.startsWith('prod-new')) {
      return apiFetch<Product>(`/products/${encodeURIComponent(updatedProduct.id)}`, {
        method: 'PUT',
        body: JSON.stringify(updatedProduct),
      });
    } else {
      return apiFetch<Product>('/products', {
        method: 'POST',
        body: JSON.stringify(updatedProduct),
      });
    }
  },

  deleteProduct: async (id: string): Promise<void> => {
    await apiFetch(`/products/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  updateVariantStock: async (productId: string, variantId: string, newStock: number): Promise<void> => {
    await apiFetch(`/products/${encodeURIComponent(productId)}/variants/${encodeURIComponent(variantId)}/stock`, {
      method: 'PATCH',
      body: JSON.stringify({ stock: newStock }),
    });
  }
};
