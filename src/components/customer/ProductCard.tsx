import React, { useState } from 'react';
import { Heart, Eye, ShoppingBag, Flame, Sparkles, Share2, Check } from 'lucide-react';
import { Product } from '../../types/product';
import { useStore } from '../../context/StoreContext';
import { shareProduct } from '../../utils/navigation';

interface ProductCardProps {
  product: Product;
  onNavigate: (page: string, params?: any) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onNavigate }) => {
  const { toggleWishlist, isInWishlist, openQuickView, addToCart, showToast } = useStore();
  const [isHovered, setIsHovered] = useState(false);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShareClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const result = await shareProduct(product, { preferNativeShare: false });
    if (result.status === 'copied') {
      setCopiedLink(true);
      showToast('Link Copied', `Direct link for ${product.name} copied!`, 'success');
      window.setTimeout(() => setCopiedLink(false), 2000);
    } else {
      showToast('Copy Failed', 'Could not copy product link.', 'error');
    }
  };

  const isSaved = isInWishlist(product.id);
  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
  const isOutOfStock = totalStock === 0;

  const discountPercent = product.salePrice
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : 0;

  const displayImage = isHovered && product.images[1] ? product.images[1] : product.images[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    // If has single size/color, add directly, otherwise open quick view
    if (product.sizes.length === 1 && product.colors.length === 1) {
      const color = product.colors[0];
      addToCart(product, color.name, color.hex, product.sizes[0], 1);
    } else {
      openQuickView(product);
    }
  };

  return (
    <div
      className="group relative flex flex-col bg-reckless-card border border-white/10 hover:border-white/40 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Image Container */}
      <div
        onClick={() => onNavigate('product-detail', { slug: product.slug })}
        className="relative aspect-[3/4] bg-reckless-black overflow-hidden cursor-pointer"
      >
        <img
          src={displayImage}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
          decoding="async"
        />

        {/* Badges Overlay */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          {product.isNewArrival && (
            <span className="stamp-badge border-reckless-acid/50 text-reckless-acid bg-black/80">
              <Sparkles className="w-3 h-3 mr-1 inline" /> NEW DROP
            </span>
          )}
          {product.isBestSeller && (
            <span className="stamp-badge border-reckless-accent/50 text-reckless-accent bg-black/80">
              <Flame className="w-3 h-3 mr-1 inline" /> BEST SELLER
            </span>
          )}
          {discountPercent > 0 && (
            <span className="stamp-badge border-reckless-acid bg-reckless-acid text-black font-black text-[10px] tracking-wider">
              -{discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Out of Stock banner overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/75 backdrop-blur-[2px] flex items-center justify-center z-20">
            <span className="stamp-badge border-reckless-red text-reckless-red text-sm font-black px-4 py-1.5 bg-black/90">
              SOLD OUT
            </span>
          </div>
        )}

        {/* Action Buttons Top Right */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-2 z-20">
          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`w-9 h-9 border flex items-center justify-center transition-all ${
              isSaved
                ? 'bg-reckless-accent border-reckless-accent text-white'
                : 'bg-black/70 border-white/20 text-reckless-offwhite hover:border-white hover:text-white'
            }`}
            aria-label="Wishlist"
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>

          {/* Quick View Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              openQuickView(product);
            }}
            className="w-9 h-9 bg-black/70 border border-white/20 flex items-center justify-center text-reckless-offwhite hover:border-white hover:text-white transition-all opacity-0 group-hover:opacity-100 hidden sm:flex"
            aria-label="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>

          {/* Copy / Share Product Link Button */}
          <button
            onClick={handleShareClick}
            className={`w-9 h-9 border flex items-center justify-center transition-all ${
              copiedLink
                ? 'bg-reckless-acid border-reckless-acid text-black'
                : 'bg-black/70 border-white/20 text-reckless-offwhite hover:border-white hover:text-white'
            }`}
            aria-label="Copy product link"
            title="Copy direct product link"
          >
            {copiedLink ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Quick Add Overlay Bar on Bottom of Image */}
        {!isOutOfStock && (
          <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/90 via-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
            <button
              onClick={handleQuickAdd}
              className="w-full streetwear-btn-primary py-2 text-xs flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>QUICK ADD</span>
            </button>
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="p-4 flex flex-col flex-1 justify-between bg-reckless-card">
        <div>
          {/* Collection & Category line */}
          <div className="flex items-center justify-between text-[10px] font-mono uppercase text-reckless-muted mb-1">
            <span>{product.collection}</span>
            <span>{product.category}</span>
          </div>

          {/* Title */}
          <h3
            onClick={() => onNavigate('product-detail', { slug: product.slug })}
            className="font-display font-bold text-sm tracking-wide uppercase text-white hover:text-reckless-acid transition-colors cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          {/* Color swatches */}
          <div className="flex items-center gap-1.5 my-2.5">
            {product.colors.map((c, i) => (
              <span
                key={c.name}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedColorIndex(i);
                }}
                className={`w-3.5 h-3.5 rounded-full border cursor-pointer transition-transform ${
                  selectedColorIndex === i ? 'scale-125 border-white ring-1 ring-white/50' : 'border-white/30 hover:scale-110'
                }`}
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
            <span className="text-[10px] font-mono text-reckless-muted ml-1">
              ({product.colors.length} {product.colors.length === 1 ? 'color' : 'colors'})
            </span>
          </div>
        </div>

        {/* Price & Sizes */}
        <div className="pt-2 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-baseline gap-2 font-mono">
            <span className="text-sm font-bold text-white">
              {product.salePrice || product.price} EGP
            </span>
            {product.salePrice && product.salePrice < product.price && (
              <>
                <span className="text-[11px] text-reckless-muted line-through">
                  {product.price} EGP
                </span>
                <span className="text-[10px] font-bold text-reckless-acid font-mono">
                  (-{discountPercent}%)
                </span>
              </>
            )}
          </div>

          <div className="font-mono text-[10px] text-reckless-muted uppercase tracking-wider">
            {product.sizes.join(' · ')}
          </div>
        </div>
      </div>
    </div>
  );
};
