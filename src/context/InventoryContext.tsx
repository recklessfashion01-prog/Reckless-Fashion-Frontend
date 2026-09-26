import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '../types/product';
import { mockProducts } from '../data/mockProducts';
import { productService } from '../services/productService';
import { storage, STORAGE_KEYS } from '../services/api';
import { OrderItem } from '../types/order';

interface InventoryContextType {
  products: Product[];
  isLoading: boolean;
  updateVariantStock: (productId: string, variantId: string, newStock: number) => Promise<void>;
  saveProduct: (product: Product) => Promise<Product>;
  deleteProduct: (productId: string) => Promise<void>;
  decrementStockForOrder: (items: OrderItem[]) => Promise<void>;
  getProductById: (id: string) => Product | undefined;
  getProductBySlug: (slug: string) => Product | undefined;
  refreshProducts: () => Promise<void>;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export const InventoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => storage.get<Product[]>(STORAGE_KEYS.PRODUCTS, mockProducts));
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    storage.set(STORAGE_KEYS.PRODUCTS, products);
  }, [products]);

  const refreshProducts = async () => {
    setIsLoading(true);
    try {
      const data = await productService.getProducts();
      setProducts(data);
    } finally {
      setIsLoading(false);
    }
  };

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
    setProducts((prev) => {
      const updated = prev.map((p) => {
        const matchedItems = items.filter((i) => i.productId === p.id);
        if (matchedItems.length === 0) return p;

        const updatedVariants = p.variants.map((v) => {
          const itemMatch = matchedItems.find((i) => i.sku === v.sku || (i.color === v.color && i.size === v.size));
          if (itemMatch) {
            const nextStock = Math.max(0, v.stock - itemMatch.quantity);
            return {
              ...v,
              stock: nextStock,
              isAvailable: nextStock > 0,
            };
          }
          return v;
        });

        return { ...p, variants: updatedVariants };
      });
      storage.set(STORAGE_KEYS.PRODUCTS, updated);
      return updated;
    });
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
        isLoading,
        updateVariantStock,
        saveProduct,
        deleteProduct,
        decrementStockForOrder,
        getProductById,
        getProductBySlug,
        refreshProducts,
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
