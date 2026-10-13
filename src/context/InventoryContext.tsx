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

export const InventoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const refreshProducts = async () => {
    try {
      const data = await productService.getProducts();
      setProducts(data || []);
    } catch (e) {
      console.warn('Could not load products from backend API:', e);
    }
  };

  const refreshCategories = async () => {
    try {
      const data = await productService.getCategories();
      setCategories(data || []);
    } catch (e) {
      console.warn('Could not load categories from backend API:', e);
    }
  };

  const refreshCollections = async () => {
    try {
      const data = await productService.getCollections();
      setCollections(data || []);
    } catch (e) {
      console.warn('Could not load collections from backend API:', e);
    }
  };

  const refreshAll = async () => {
    setIsLoading(true);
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
