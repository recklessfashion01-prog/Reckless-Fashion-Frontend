import React, { useState, useMemo, useEffect } from 'react';
import { FilterSidebar, FilterState } from '../../components/customer/FilterSidebar';
import { ProductCard } from '../../components/customer/ProductCard';
import { useInventory } from '../../context/InventoryContext';
import { SlidersHorizontal, ArrowUpDown, Grid, LayoutGrid, RotateCcw } from 'lucide-react';
import { ProductSize } from '../../types/product';

interface ShopPageProps {
  onNavigate: (page: string, params?: any) => void;
  initialCategory?: string;
  initialFilter?: string;
  initialSort?: string;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  onNavigate,
  initialCategory,
  initialFilter,
  initialSort,
}) => {
  const { products, categories } = useInventory();

  const disabledCategoryNames = useMemo(() => {
    return new Set(categories.filter((c) => !c.isActive).map((c) => c.name.toLowerCase()));
  }, [categories]);

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<string>(initialSort || 'newest');
  const [columnCount, setColumnCount] = useState<3 | 4>(4);

  const [filters, setFilters] = useState<FilterState>({
    category: initialCategory ? [initialCategory] : [],
    sizes: [],
    colors: [],
    minPrice: 0,
    maxPrice: 3500,
    inStockOnly: false,
    newArrivalsOnly: initialFilter === 'new',
    onSaleOnly: initialFilter === 'sale',
  });

  useEffect(() => {
    if (initialCategory) {
      setFilters((prev) => ({ ...prev, category: [initialCategory] }));
    }
  }, [initialCategory]);

  const handleResetFilters = () => {
    setFilters({
      category: [],
      sizes: [],
      colors: [],
      minPrice: 0,
      maxPrice: 3500,
      inStockOnly: false,
      newArrivalsOnly: false,
      onSaleOnly: false,
    });
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (!product.isActive) return false;
      if (disabledCategoryNames.has(product.category.toLowerCase())) return false;

      // Category filter
      if (filters.category.length > 0 && !filters.category.includes(product.category)) {
        return false;
      }

      // Size filter
      if (filters.sizes.length > 0) {
        const hasMatchingSize = product.sizes.some((s) => filters.sizes.includes(s));
        if (!hasMatchingSize) return false;
      }

      // Color filter
      if (filters.colors.length > 0) {
        const hasMatchingColor = product.colors.some((c) =>
          filters.colors.some((fc) => c.name.toLowerCase().includes(fc.toLowerCase()))
        );
        if (!hasMatchingColor) return false;
      }

      // Price filter
      const effectivePrice = product.salePrice || product.price;
      if (effectivePrice > filters.maxPrice) return false;

      // In stock only
      if (filters.inStockOnly) {
        const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
        if (totalStock === 0) return false;
      }

      // New Arrivals
      if (filters.newArrivalsOnly && !product.isNewArrival) return false;

      // On Sale
      if (filters.onSaleOnly && !product.salePrice) return false;

      return true;
    });
  }, [products, filters]);

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (sortBy === 'price-low') {
      list.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
    } else if (sortBy === 'best-selling') {
      list.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    } else {
      // newest
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return list;
  }, [filteredProducts, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title & Breadcrumb Header */}
      <div className="border-b border-white/10 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-reckless-muted uppercase mb-1">
          <button onClick={() => onNavigate('home')} className="hover:text-white">HOME</button>
          <span>/</span>
          <span className="text-white">CATALOG</span>
          {filters.category.length === 1 && (
            <>
              <span>/</span>
              <span className="text-reckless-acid font-bold">{filters.category[0]}</span>
            </>
          )}
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white font-extrabold tracking-wider uppercase leading-none">
              {filters.category.length === 1 ? filters.category[0] : 'ALL STREETWEAR PIECES'}
            </h1>
            <p className="font-mono text-xs text-reckless-muted mt-1 uppercase">
              SHOWING {sortedProducts.length} LIMITED EDITION GARMENTS
            </p>
          </div>

          {/* Sort & View Controls */}
          <div className="flex items-center gap-3 self-start md:self-auto font-mono text-xs">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-reckless-dark border border-white/20 text-white"
            >
              <SlidersHorizontal className="w-4 h-4 text-reckless-acid" />
              <span>FILTER</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 bg-reckless-dark border border-white/20 px-3 py-2 text-white">
              <ArrowUpDown className="w-3.5 h-3.5 text-reckless-muted" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs uppercase focus:outline-none cursor-pointer"
              >
                <option value="newest" className="bg-black text-white">Newest First</option>
                <option value="price-low" className="bg-black text-white">Price: Low to High</option>
                <option value="price-high" className="bg-black text-white">Price: High to Low</option>
                <option value="best-selling" className="bg-black text-white">Best Selling</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Shop Grid with Filter Sidebar */}
      <div className="flex gap-8 items-start">
        {/* Sidebar */}
        <FilterSidebar
          filters={filters}
          onChange={setFilters}
          onReset={handleResetFilters}
          isOpen={mobileFilterOpen}
          onClose={() => setMobileFilterOpen(false)}
          totalResultsCount={sortedProducts.length}
        />

        {/* Product Grid Area */}
        <div className="flex-1 min-w-0">
          {sortedProducts.length === 0 ? (
            <div className="py-20 text-center space-y-4 border border-white/10 p-8 bg-reckless-card">
              <h3 className="font-display font-bold text-xl uppercase text-white">NO PIECES MATCHED</h3>
              <p className="font-mono text-xs text-reckless-muted max-w-sm mx-auto">
                Try clearing active filters or adjusting price range to view available pieces.
              </p>
              <button
                onClick={handleResetFilters}
                className="streetwear-btn-primary text-xs py-3 px-6 mt-2"
              >
                RESET ALL FILTERS
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} onNavigate={onNavigate} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
