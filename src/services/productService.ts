import { Product, ProductReview, Category, Collection, ProductInterestAnalytics } from '../types/product';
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

  getCategories: async (isActive?: boolean): Promise<Category[]> => {
    const qs = isActive !== undefined ? `?isActive=${isActive}` : '';
    return apiFetch<Category[]>(`/categories${qs}`);
  },

  getCollections: async (isActive?: boolean): Promise<Collection[]> => {
    const qs = isActive !== undefined ? `?isActive=${isActive}` : '';
    return apiFetch<Collection[]>(`/collections${qs}`);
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
  },

  toggleReviewApproval: async (reviewId: string): Promise<{ success: boolean; isApproved: boolean }> => {
    return apiFetch<{ success: boolean; isApproved: boolean }>(`/products/reviews/${encodeURIComponent(reviewId)}/approve`, {
      method: 'PATCH',
    });
  },

  deleteReview: async (reviewId: string): Promise<void> => {
    await apiFetch(`/products/reviews/${encodeURIComponent(reviewId)}`, {
      method: 'DELETE',
    });
  },

  getAllReviews: async (): Promise<ProductReview[]> => {
    return apiFetch<ProductReview[]>('/products/reviews');
  },

  recordProductView: async (
    productId: string,
    viewData?: { userId?: string; userName?: string; userEmail?: string; source?: string }
  ): Promise<{ success: boolean; viewCount: number; uniqueViewers: number }> => {
    return apiFetch<{ success: boolean; viewCount: number; uniqueViewers: number }>(
      `/products/${encodeURIComponent(productId)}/view`,
      {
        method: 'POST',
        body: JSON.stringify(viewData || {}),
      }
    );
  },

  recordProductFavorite: async (
    productId: string,
    favData: { userId?: string; userName?: string; userEmail?: string; isFavorite: boolean }
  ): Promise<{ success: boolean; favoriteCount: number; isFavorite: boolean }> => {
    return apiFetch<{ success: boolean; favoriteCount: number; isFavorite: boolean }>(
      `/products/${encodeURIComponent(productId)}/favorite`,
      {
        method: 'POST',
        body: JSON.stringify(favData),
      }
    );
  },

  getProductInterestAnalytics: async (): Promise<ProductInterestAnalytics[]> => {
    return apiFetch<ProductInterestAnalytics[]>('/products/analytics/interest');
  },

  resetProductViews: async (): Promise<void> => {
    await apiFetch('/products/analytics/views', {
      method: 'DELETE',
    });
  }
};
