import React, { useState } from 'react';
import { X, Heart, ShieldCheck, ArrowRight, Eye, Share2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductSize } from '../../types/product';
import { shareProduct } from '../../utils/navigation';

interface QuickViewModalProps {
  onNavigate: (page: string, params?: any) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ onNavigate }) => {
  const { quickViewProduct, closeQuickView, addToCart, toggleWishlist, isInWishlist, showToast } = useStore();

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState<ProductSize>(product.sizes[0] || 'M');
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const selectedColorObj = product.colors.find((c) => c.name === selectedColor) || product.colors[0];

  // Find exact variant
  const currentVariant = product.variants.find(
    (v) => v.color.toLowerCase() === selectedColor.toLowerCase() && v.size === selectedSize
  );

  const isOutOfStock = !currentVariant || currentVariant.stock <= 0;
  const currentStock = currentVariant ? currentVariant.stock : 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    const added = addToCart(product, selectedColor, selectedColorObj?.hex || '#000', selectedSize, quantity);
    if (added) {
      closeQuickView();
    }
  };

  const isSaved = isInWishlist(product.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={closeQuickView} />

      <div className="relative bg-reckless-dark border border-white/20 text-reckless-offwhite max-w-4xl w-full p-6 sm:p-8 shadow-2xl animate-fade-in z-10 max-h-[95vh] overflow-y-auto">
        <button
          onClick={closeQuickView}
          className="absolute top-4 right-4 p-2 text-reckless-muted hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Product Media Column */}
          <div className="space-y-4">
            <div className="aspect-[4/5] bg-reckless-black border border-white/10 overflow-hidden relative">
              <img
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.salePrice && (
                <div className="absolute top-3 left-3 stamp-badge bg-reckless-accent text-white border-none">
                  SALE -{Math.round(((product.price - product.salePrice) / product.price) * 100)}%
                </div>
              )}
            </div>

            {/* Thumbnail Row */}
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    className={`w-16 h-20 border overflow-hidden transition-all ${
                      activeImageIndex === i ? 'border-reckless-offwhite ring-1 ring-white' : 'border-white/20 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details & Controls Column */}
          <div className="space-y-5">
            <div>
              <div className="font-mono text-xs text-reckless-acid uppercase tracking-widest mb-1">
                {product.collection} /// {product.category}
              </div>
              <h2 className="font-display font-bold text-2xl uppercase tracking-wider text-white">
                {product.name}
              </h2>
              {product.tagline && (
                <p className="font-mono text-xs text-reckless-muted mt-1 uppercase">
                  {product.tagline}
                </p>
              )}
            </div>

            {/* Price */}
            <div className="flex flex-wrap items-center gap-3 font-mono">
              <span className="text-2xl font-black text-white">
                {product.salePrice || product.price} EGP
              </span>
              {product.salePrice && product.salePrice < product.price && (
                <>
                  <span className="text-base text-reckless-muted line-through decoration-white/40">
                    {product.price} EGP
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 bg-reckless-acid text-black font-black text-xs uppercase tracking-wider">
                    -{Math.round(((product.price - product.salePrice) / product.price) * 100)}% OFF
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 border border-white/20 bg-white/5 text-reckless-offwhite text-xs font-bold uppercase tracking-wider">
                    SAVE {product.price - product.salePrice} EGP
                  </span>
                </>
              )}
            </div>

            {/* Color Swatches */}
            <div className="space-y-2">
              <label className="block font-mono text-xs uppercase text-reckless-muted">
                COLOR: <span className="text-white font-bold">{selectedColor}</span>
              </label>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    className={`flex items-center gap-2 px-3 py-1.5 border text-xs font-mono transition-all ${
                      selectedColor === c.name
                        ? 'border-white bg-white/10 text-white font-bold'
                        : 'border-white/20 text-reckless-muted hover:border-white/40'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white/30"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-2">
              <div className="flex justify-between items-center font-mono text-xs">
                <span className="text-reckless-muted">
                  SIZE: <span className="text-white font-bold">{selectedSize}</span>
                </span>
                {isOutOfStock && (
                  <span className="text-[11px] text-reckless-red font-bold uppercase">
                    OUT OF STOCK
                  </span>
                )}
              </div>

              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((s) => {
                  const sizeVariant = product.variants.find(
                    (v) => v.color.toLowerCase() === selectedColor.toLowerCase() && v.size === s
                  );
                  const isSizeOOS = !sizeVariant || sizeVariant.stock <= 0;

                  return (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`py-3 font-display font-bold text-sm tracking-wider uppercase border transition-all relative ${
                        selectedSize === s
                          ? 'border-reckless-offwhite bg-white text-black'
                          : isSizeOOS
                          ? 'border-white/10 bg-black/40 text-reckless-muted/40 cursor-pointer line-through'
                          : 'border-white/20 text-reckless-offwhite hover:border-white bg-reckless-card'
                      }`}
                    >
                      {s}
                      {isSizeOOS && (
                        <span className="absolute -top-1.5 -right-1.5 font-mono text-[8px] bg-red-950 text-red-400 px-1 border border-red-800 uppercase no-underline">
                          OOS
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className="flex-1 streetwear-btn-primary py-4 text-sm"
                >
                  {isOutOfStock ? 'OUT OF STOCK' : `ADD TO BAG — ${(product.salePrice || product.price) * quantity} EGP`}
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-4 border transition-colors ${
                    isSaved ? 'border-reckless-accent text-reckless-accent bg-reckless-accent/10' : 'border-white/20 text-reckless-offwhite hover:border-white'
                  }`}
                  aria-label="Save item"
                  title="Save to wishlist"
                >
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                </button>

                <button
                  onClick={async () => {
                    const result = await shareProduct(product, { preferNativeShare: false });
                    if (result.status === 'copied') {
                      showToast('Link Copied', `Direct link for ${product.name} copied!`, 'success');
                    } else {
                      showToast('Copy Failed', 'Could not copy product link.', 'error');
                    }
                  }}
                  className="p-4 border border-white/20 text-reckless-offwhite hover:border-white hover:text-reckless-acid transition-colors"
                  aria-label="Copy product link"
                  title="Copy direct product link"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              <button
                onClick={() => {
                  closeQuickView();
                  onNavigate('product-detail', { slug: product.slug });
                }}
                className="w-full streetwear-btn-outline py-2.5 text-xs flex items-center justify-center gap-2"
              >
                <span>VIEW FULL PRODUCT DETAILS & REVIEWS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-3 bg-black/50 border border-white/10 font-mono text-[11px] text-reckless-muted flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-reckless-acid shrink-0" />
              <span>100% Cash on Delivery. Pay only when you receive and inspect your package.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
