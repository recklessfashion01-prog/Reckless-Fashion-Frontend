import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Category, Collection } from '../types/product';
import { productService } from '../services/productService';
import { OrderItem } from '../types/order';

interface InventoryContextType {
  products: Product[];
  categories: Category[];
  collections: Collection[];
  isLoading: boolean;
  updateVariantStock: (productId: string, variantId: string, newStock: number) => Promise<void>;
  saveProduct: (product: Product) => Promise<Product>;
  deleteProduct: (productId: string) => Promise<void>;
  decrementStockForOrder: (items: OrderItem[]) => Promise<void>;
  getProductById: (id: string) => Product | undefined;
  getProductBySlug: (slug: string) => Product | undefined;
  refreshProducts: () => Promise<void>;
  refreshCategories: () => Promise<void>;
  refreshCollections: () => Promise<void>;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

const CACHE_KEYS = {
  PRODUCTS: 'reckless_cache_products_v1',
  CATEGORIES: 'reckless_cache_categories_v1',
  COLLECTIONS: 'reckless_cache_collections_v1',
};

function readSessionCache<T>(key: string): T[] {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeSessionCache<T>(key: string, data: T[]): void {
  try {
    sessionStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignore private browsing / storage quota errors
  }
}

export const InventoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => readSessionCache<Product>(CACHE_KEYS.PRODUCTS));
  const [categories, setCategories] = useState<Category[]>(() => readSessionCache<Category>(CACHE_KEYS.CATEGORIES));
  const [collections, setCollections] = useState<Collection[]>(() => readSessionCache<Collection>(CACHE_KEYS.COLLECTIONS));
  const [isLoading, setIsLoading] = useState<boolean>(() => readSessionCache<Product>(CACHE_KEYS.PRODUCTS).length === 0);

  const refreshProducts = async () => {
    try {
      const data = await productService.getProducts();
      const list = data || [];
      setProducts(list);
      writeSessionCache(CACHE_KEYS.PRODUCTS, list);
    } catch (e) {
      console.warn('Could not load products from backend API:', e);
    }
  };

  const refreshCategories = async () => {
    try {
      const data = await productService.getCategories();
      const list = data || [];
      setCategories(list);
      writeSessionCache(CACHE_KEYS.CATEGORIES, list);
    } catch (e) {
      console.warn('Could not load categories from backend API:', e);
    }
  };

  const refreshCollections = async () => {
    try {
      const data = await productService.getCollections();
      const list = data || [];
      setCollections(list);
      writeSessionCache(CACHE_KEYS.COLLECTIONS, list);
    } catch (e) {
      console.warn('Could not load collections from backend API:', e);
    }
  };

  const refreshAll = async () => {
    if (products.length === 0) {
      setIsLoading(true);
    }
    try {
      await Promise.all([refreshProducts(), refreshCategories(), refreshCollections()]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshAll();
  }, []);

  const updateVariantStock = async (productId: string, variantId: string, newStock: number) => {
    await productService.updateVariantStock(productId, variantId, newStock);
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          return {
            ...p,
            variants: p.variants.map((v) =>
              v.id === variantId ? { ...v, stock: Math.max(0, newStock), isAvailable: newStock > 0 } : v
            ),
          };
        }
        return p;
      })
    );
  };

  const saveProduct = async (product: Product): Promise<Product> => {
    const saved = await productService.updateProduct(product);
    setProducts((prev) => {
      const index = prev.findIndex((p) => p.id === saved.id);
      if (index !== -1) {
        const copy = [...prev];
        copy[index] = saved;
        return copy;
      }
      return [saved, ...prev];
    });
    return saved;
  };

  const deleteProduct = async (productId: string) => {
    await productService.deleteProduct(productId);
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const decrementStockForOrder = async (items: OrderItem[]) => {
    await refreshProducts();
  };

  const getProductById = (id: string): Product | undefined => {
    return products.find((p) => p.id === id);
  };

  const getProductBySlug = (slug: string): Product | undefined => {
    return products.find((p) => p.slug === slug || p.id === slug);
  };

  return (
    <InventoryContext.Provider
      value={{
        products,
        categories,
        collections,
        isLoading,
        updateVariantStock,
        saveProduct,
        deleteProduct,
        decrementStockForOrder,
        getProductById,
        getProductBySlug,
        refreshProducts,
        refreshCategories,
        refreshCollections,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = (): InventoryContextType => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
};
