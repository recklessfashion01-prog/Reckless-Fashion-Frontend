import React from 'react';
import { Ruler, Plus, Minus, AlertCircle, CheckCircle2, Flame } from 'lucide-react';
import { Product, ProductColor, ProductSize, ProductVariant } from '../../types/product';

interface VariantSelectorProps {
  product: Product;
  selectedColor: string;
  selectedSize: ProductSize;
  quantity: number;
  onColorChange: (colorName: string) => void;
  onSizeChange: (size: ProductSize) => void;
  onQuantityChange: (qty: number) => void;
  onOpenSizeGuide: () => void;
}

export const VariantSelector: React.FC<VariantSelectorProps> = ({
  product,
  selectedColor,
  selectedSize,
  quantity,
  onColorChange,
  onSizeChange,
  onQuantityChange,
  onOpenSizeGuide,
}) => {
  // Find currently active variant
  const currentVariant: ProductVariant | undefined = product.variants.find(
    (v) => v.color.toLowerCase() === selectedColor.toLowerCase() && v.size === selectedSize
  );

  const currentStock = currentVariant ? currentVariant.stock : 0;
  const isOutOfStock = !currentVariant || currentStock === 0;

  return (
    <div className="space-y-6">
      {/* Color Selection */}
      <div className="space-y-2.5">
        <div className="flex justify-between items-center font-mono text-xs">
          <span className="text-reckless-muted">
            COLORWAY: <span className="text-white font-bold uppercase">{selectedColor}</span>
          </span>
          <span className="text-[10px] text-reckless-muted">
            {product.colors.length} {product.colors.length === 1 ? 'OPTION' : 'OPTIONS'}
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          {product.colors.map((c) => {
            const isSelected = selectedColor === c.name;
            return (
              <button
                key={c.name}
                onClick={() => onColorChange(c.name)}
                className={`flex items-center gap-2.5 px-4 py-2 border font-mono text-xs transition-all ${
                  isSelected
                    ? 'border-white bg-white/10 text-white font-bold ring-1 ring-white/50'
                    : 'border-white/20 text-reckless-muted hover:border-white/40 hover:text-white bg-reckless-card'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Size Selection */}
      <div className="space-y-2.5">
        <div className="flex justify-between items-center font-mono text-xs">
          <span className="text-reckless-muted">
            SIZE: <span className="text-white font-bold uppercase">{selectedSize}</span>
          </span>
          <button
            onClick={onOpenSizeGuide}
            className="text-reckless-acid hover:underline flex items-center gap-1 font-bold text-[11px]"
          >
            <Ruler className="w-3.5 h-3.5" />
            <span>SIZE & FIT GUIDE</span>
          </button>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {product.sizes.map((s) => {
            const sizeVariant = product.variants.find(
              (v) => v.color.toLowerCase() === selectedColor.toLowerCase() && v.size === s
            );
            const isSizeOOS = !sizeVariant || sizeVariant.stock <= 0;
            const isSelected = selectedSize === s;

            return (
              <button
                key={s}
                onClick={() => onSizeChange(s)}
                className={`py-3.5 font-display font-bold text-sm tracking-wider uppercase border transition-all relative ${
                  isSelected
                    ? 'border-white bg-white text-black font-extrabold shadow-lg'
                    : isSizeOOS
                    ? 'border-white/10 bg-black/40 text-reckless-muted/30 line-through cursor-pointer'
                    : 'border-white/20 text-reckless-offwhite hover:border-white bg-reckless-card'
                }`}
              >
                <span>{s}</span>
                {isSizeOOS ? (
                  <span className="absolute -top-1.5 -right-1.5 font-mono text-[8px] bg-red-950 text-red-400 px-1 border border-red-800 uppercase no-underline">
                    OOS
                  </span>
                ) : sizeVariant && sizeVariant.stock <= 4 ? (
                  <span className="absolute -top-1.5 -right-1.5 font-mono text-[8px] bg-amber-950 text-amber-300 px-1 border border-amber-800 uppercase">
                    {sizeVariant.stock}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Variant Live Stock Feedback */}
      <div className="p-3 bg-reckless-card border border-white/10 flex items-center justify-between text-xs font-mono">
        <span className="text-reckless-muted uppercase">STOCK AVAILABILITY:</span>
        <div>
          {isOutOfStock ? (
            <span className="text-reckless-red font-bold flex items-center gap-1.5 uppercase">
              <AlertCircle className="w-4 h-4" /> OUT OF STOCK ({selectedColor} / {selectedSize})
            </span>
          ) : currentStock <= 4 ? (
            <span className="text-reckless-orange font-bold flex items-center gap-1.5 uppercase animate-pulse">
              <Flame className="w-4 h-4" /> LOW STOCK: ONLY {currentStock} LEFT IN WAREHOUSE
            </span>
          ) : (
            <span className="text-reckless-acid font-bold flex items-center gap-1.5 uppercase">
              <CheckCircle2 className="w-4 h-4" /> IN STOCK ({currentStock} AVAILABLE FOR DISPATCH)
            </span>
          )}
        </div>
      </div>

      {/* Quantity Selector */}
      {!isOutOfStock && (
        <div className="flex items-center gap-4">
          <label className="font-mono text-xs uppercase text-reckless-muted">QUANTITY:</label>
          <div className="flex items-center border border-white/20 bg-reckless-black">
            <button
              onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
              className="p-2 text-reckless-muted hover:text-white transition-colors disabled:opacity-30"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-4 text-xs font-mono font-bold text-white min-w-[30px] text-center">
              {quantity}
            </span>
            <button
              onClick={() => onQuantityChange(Math.min(currentStock, quantity + 1))}
              disabled={quantity >= currentStock}
              className="p-2 text-reckless-muted hover:text-white transition-colors disabled:opacity-30"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          {quantity >= currentStock && currentStock > 0 && (
            <span className="font-mono text-[10px] text-reckless-orange uppercase">
              (MAX STOCK LIMIT)
            </span>
          )}
        </div>
      )}
    </div>
  );
};
