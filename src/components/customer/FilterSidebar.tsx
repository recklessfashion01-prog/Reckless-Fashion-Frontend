import React from 'react';
import { X, RotateCcw, Check, Filter } from 'lucide-react';
import { ProductSize } from '../../types/product';
import { useInventory } from '../../context/InventoryContext';

export interface FilterState {
  category: string[];
  sizes: ProductSize[];
  colors: string[];
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  newArrivalsOnly: boolean;
  onSaleOnly: boolean;
}

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onReset: () => void;
  isOpen: boolean;
  onClose: () => void;
  totalResultsCount: number;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onChange,
  onReset,
  isOpen,
  onClose,
  totalResultsCount,
}) => {
  const { categories: inventoryCategories } = useInventory();
  const activeCategoryList = inventoryCategories.filter((c) => c.isActive).map((c) => c.name);
  const categories = activeCategoryList.length > 0 ? activeCategoryList : ['T-Shirts', 'Hoodies', 'Pants', 'Jackets', 'Accessories'];
  const sizes: ProductSize[] = ['S', 'M', 'L', 'XL', 'XXL'];
  const colorOptions = [
    { name: 'Black', hex: '#0a0a0a' },
    { name: 'Off-White', hex: '#ebeae3' },
    { name: 'Grey', hex: '#71717a' },
    { name: 'Acid', hex: '#2b2b2e' },
    { name: 'Olive', hex: '#3a4035' },
    { name: 'Blue', hex: '#4b5563' },
  ];

  const handleCategoryToggle = (cat: string) => {
    const exists = filters.category.includes(cat);
    const updated = exists ? filters.category.filter((c) => c !== cat) : [...filters.category, cat];
    onChange({ ...filters, category: updated });
  };

  const handleSizeToggle = (size: ProductSize) => {
    const exists = filters.sizes.includes(size);
    const updated = exists ? filters.sizes.filter((s) => s !== size) : [...filters.sizes, size];
    onChange({ ...filters, sizes: updated });
  };

  const handleColorToggle = (color: string) => {
    const exists = filters.colors.some((c) => c.toLowerCase().includes(color.toLowerCase()));
    const updated = exists
      ? filters.colors.filter((c) => !c.toLowerCase().includes(color.toLowerCase()))
      : [...filters.colors, color];
    onChange({ ...filters, colors: updated });
  };

  const activeFiltersCount =
    filters.category.length +
    filters.sizes.length +
    filters.colors.length +
    (filters.inStockOnly ? 1 : 0) +
    (filters.newArrivalsOnly ? 1 : 0) +
    (filters.onSaleOnly ? 1 : 0) +
    (filters.maxPrice < 3500 ? 1 : 0);

  const filterContent = (
    <div className="space-y-6">
      {/* Header with active count & reset */}
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-reckless-acid" />
          <span className="font-display font-bold text-sm tracking-wider uppercase text-white">
            FILTERS {activeFiltersCount > 0 && `(${activeFiltersCount})`}
          </span>
        </div>
        {activeFiltersCount > 0 && (
          <button
            onClick={onReset}
            className="flex items-center gap-1 text-[11px] font-mono text-reckless-muted hover:text-white transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>RESET</span>
          </button>
        )}
      </div>

      {/* Quick Toggles */}
      <div className="space-y-2.5 pb-5 border-b border-white/10 font-mono text-xs">
        <label className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onChange({ ...filters, inStockOnly: e.target.checked })}
            className="w-4 h-4 rounded-none bg-black border-white/30 text-reckless-acid focus:ring-0"
          />
          <span className="text-reckless-offwhite group-hover:text-white uppercase">In Stock Only</span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={filters.newArrivalsOnly}
            onChange={(e) => onChange({ ...filters, newArrivalsOnly: e.target.checked })}
            className="w-4 h-4 rounded-none bg-black border-white/30 text-reckless-acid focus:ring-0"
          />
          <span className="text-reckless-offwhite group-hover:text-white uppercase">New Drop Only</span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={filters.onSaleOnly}
            onChange={(e) => onChange({ ...filters, onSaleOnly: e.target.checked })}
            className="w-4 h-4 rounded-none bg-black border-white/30 text-reckless-acid focus:ring-0"
          />
          <span className="text-reckless-offwhite group-hover:text-white uppercase">On Sale / Discounted</span>
        </label>
      </div>

      {/* Categories */}
      <div className="space-y-3 pb-5 border-b border-white/10">
        <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-reckless-muted">
          CATEGORIES
        </h4>
        <div className="space-y-2">
          {categories.map((cat) => {
            const isSelected = filters.category.includes(cat);
            return (
              <button
                key={cat}
                onClick={() => handleCategoryToggle(cat)}
                className={`w-full flex items-center justify-between text-xs font-mono uppercase px-2.5 py-1.5 border transition-all ${
                  isSelected
                    ? 'border-white bg-white text-black font-bold'
                    : 'border-white/10 text-reckless-muted hover:border-white/30 hover:text-white'
                }`}
              >
                <span>{cat}</span>
                {isSelected && <Check className="w-3.5 h-3.5" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sizes */}
      <div className="space-y-3 pb-5 border-b border-white/10">
        <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-reckless-muted">
          SIZES
        </h4>
        <div className="grid grid-cols-5 gap-1.5">
          {sizes.map((s) => {
            const isSelected = filters.sizes.includes(s);
            return (
              <button
                key={s}
                onClick={() => handleSizeToggle(s)}
                className={`py-2 text-xs font-display font-bold uppercase border transition-all ${
                  isSelected
                    ? 'border-white bg-white text-black font-extrabold'
                    : 'border-white/20 text-reckless-offwhite hover:border-white/50 bg-reckless-card'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Colors */}
      <div className="space-y-3 pb-5 border-b border-white/10">
        <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-reckless-muted">
          COLORWAYS
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {colorOptions.map((c) => {
            const isSelected = filters.colors.some((col) => col.toLowerCase().includes(c.name.toLowerCase()));
            return (
              <button
                key={c.name}
                onClick={() => handleColorToggle(c.name)}
                className={`flex items-center gap-2 p-2 border text-xs font-mono uppercase transition-all ${
                  isSelected
                    ? 'border-white bg-white/10 text-white font-bold'
                    : 'border-white/10 text-reckless-muted hover:border-white/30'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-white/30 shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="truncate">{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-center font-mono text-xs">
          <span className="font-bold uppercase text-reckless-muted">MAX PRICE</span>
          <span className="text-reckless-acid font-bold">{filters.maxPrice} EGP</span>
        </div>
        <input
          type="range"
          min="400"
          max="3500"
          step="50"
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-white bg-reckless-black cursor-pointer"
        />
        <div className="flex justify-between font-mono text-[10px] text-reckless-muted">
          <span>400 EGP</span>
          <span>3,500 EGP</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Filter Column */}
      <aside className="hidden lg:block w-64 shrink-0 pr-6 border-r border-white/10">
        {filterContent}
      </aside>

      {/* Mobile Filter Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
          <div className="relative ml-auto w-full max-w-xs bg-reckless-dark border-l border-white/10 text-reckless-offwhite p-6 shadow-2xl flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <span className="font-display font-bold text-base uppercase text-white">
                FILTER PRODUCTS
              </span>
              <button onClick={onClose} className="p-1 text-reckless-muted hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-1">{filterContent}</div>

            <div className="mt-6 pt-4 border-t border-white/10">
              <button onClick={onClose} className="w-full streetwear-btn-primary py-3 text-xs">
                SHOW {totalResultsCount} PRODUCTS
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
