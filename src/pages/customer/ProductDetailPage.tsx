import React, { useState, useEffect } from 'react';
import {
  Heart,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  Flame,
  Star,
  Plus,
  Minus,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Share2,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';
import { ImageGallery } from '../../components/customer/ImageGallery';
import { VariantSelector } from '../../components/customer/VariantSelector';
import { SizeGuideModal } from '../../components/common/SizeGuideModal';
import { ProductCard } from '../../components/customer/ProductCard';
import { Product, ProductSize, ProductVariant } from '../../types/product';
import { productService } from '../../services/productService';
import { useStore } from '../../context/StoreContext';
import { useInventory } from '../../context/InventoryContext';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (page: string, params?: any) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug, onNavigate }) => {
  const { products } = useInventory();
  const { addToCart, toggleWishlist, isInWishlist, showToast } = useStore();

  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<ProductSize>('M');
  const [quantity, setQuantity] = useState<number>(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState<boolean>(false);

  // Accordion open states
  const [openAccordion, setOpenAccordion] = useState<string>('description');

  useEffect(() => {
    productService.getProductBySlug(slug).then((p) => {
      if (p) {
        setProduct(p);
        setSelectedColor(p.colors[0]?.name || '');
        setSelectedSize(p.sizes[0] || 'M');
        setQuantity(1);
      }
    });
  }, [slug]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center font-mono">
        <p className="text-reckless-muted">LOADING PRODUCT ARCHIVE...</p>
      </div>
    );
  }

  // Active Variant Check
  const currentVariant: ProductVariant | undefined = product.variants.find(
    (v) => v.color.toLowerCase() === selectedColor.toLowerCase() && v.size === selectedSize
  );
  const currentStock = currentVariant ? currentVariant.stock : 0;
  const isOutOfStock = !currentVariant || currentStock === 0;

  const isSaved = isInWishlist(product.id);
  const selectedColorObj = product.colors.find((c) => c.name === selectedColor) || product.colors[0];

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, selectedColor, selectedColorObj.hex, selectedSize, quantity);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Link Copied', 'Product link copied to your clipboard!', 'info');
  };

  // Related products
  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.collection === product.collection))
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      {/* Breadcrumb Header */}
      <div className="flex items-center justify-between text-xs font-mono text-reckless-muted uppercase pb-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <button onClick={() => onNavigate('home')} className="hover:text-white">HOME</button>
          <span>/</span>
          <button onClick={() => onNavigate('shop')} className="hover:text-white">SHOP</button>
          <span>/</span>
          <button onClick={() => onNavigate('shop', { category: product.category })} className="hover:text-white">
            {product.category}
          </button>
          <span>/</span>
          <span className="text-white truncate max-w-[150px] sm:max-w-none">{product.name}</span>
        </div>

        <button onClick={handleShare} className="hover:text-white flex items-center gap-1.5 transition-colors">
          <Share2 className="w-3.5 h-3.5" />
          <span>SHARE</span>
        </button>
      </div>

      {/* Main Product Layout (2-Column) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Media Gallery (7 cols) */}
        <div className="lg:col-span-7">
          <ImageGallery
            images={product.images}
            videoUrl={product.videoUrl}
            productName={product.name}
          />
        </div>

        {/* Right Column: Product Purchase Info (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Top Stamp & Titles */}
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2 items-center">
              <span className="stamp-badge border-reckless-acid/50 text-reckless-acid">
                {product.collection}
              </span>
              <span className="stamp-badge border-white/20 text-reckless-muted">
                {product.category}
              </span>
              {product.isBestSeller && (
                <span className="stamp-badge border-reckless-accent text-reckless-accent">
                  <Flame className="w-3 h-3 mr-1 inline" /> BEST SELLER
                </span>
              )}
            </div>

            <h1 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-wider text-white">
              {product.name}
            </h1>

            {product.tagline && (
              <p className="font-mono text-xs text-reckless-acid uppercase font-bold tracking-widest">
                {product.tagline}
              </p>
            )}

            {/* Rating summary */}
            <div className="flex items-center gap-2 pt-1 font-mono text-xs text-reckless-muted">
              <div className="flex items-center text-reckless-acid">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.floor(product.rating) ? 'fill-current' : 'opacity-30'
                    }`}
                  />
                ))}
              </div>
              <span className="text-white font-bold">{product.rating}</span>
              <span>({product.reviewCount} verified reviews)</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="flex items-baseline gap-4 py-3 border-y border-white/10 font-mono">
            <span className="text-3xl font-extrabold text-white">
              {product.salePrice || product.price} EGP
            </span>
            {product.salePrice && (
              <>
                <span className="text-lg text-reckless-muted line-through">
                  {product.price} EGP
                </span>
                <span className="stamp-badge border-white text-black bg-white font-black text-xs">
                  SAVE {product.price - product.salePrice} EGP
                </span>
              </>
            )}
          </div>

          {/* Color & Size Variant Matrix Selection */}
          <VariantSelector
            product={product}
            selectedColor={selectedColor}
            selectedSize={selectedSize}
            quantity={quantity}
            onColorChange={setSelectedColor}
            onSizeChange={setSelectedSize}
            onQuantityChange={setQuantity}
            onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
          />

          {/* Primary CTA Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className="flex-1 streetwear-btn-primary py-4 text-sm tracking-widest"
              >
                {isOutOfStock
                  ? 'OUT OF STOCK'
                  : `ADD TO BAG — ${(product.salePrice || product.price) * quantity} EGP`}
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-4 border transition-colors ${
                  isSaved
                    ? 'border-reckless-accent text-reckless-accent bg-reckless-accent/10'
                    : 'border-white/20 text-reckless-offwhite hover:border-white'
                }`}
                aria-label="Save to wishlist"
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Cash on Delivery Notice */}
            <div className="p-3 bg-reckless-card border border-white/10 flex items-center gap-3 text-xs font-mono">
              <ShieldCheck className="w-5 h-5 text-reckless-acid shrink-0" />
              <div>
                <span className="text-white font-bold uppercase">CASH ON DELIVERY GUARANTEE</span>
                <p className="text-reckless-muted text-[11px] mt-0.5">
                  Inspect garment at your door before handing cash to the courier.
                </p>
              </div>
            </div>
          </div>

          {/* Accordion Specs */}
          <div className="border-t border-white/10 pt-4 divide-y divide-white/10 font-mono text-xs">
            {/* Description */}
            <div>
              <button
                onClick={() => setOpenAccordion(openAccordion === 'description' ? '' : 'description')}
                className="w-full py-3 flex justify-between items-center text-left font-display font-bold uppercase tracking-wider text-white"
              >
                <span>PRODUCT DETAILS & FIT</span>
                {openAccordion === 'description' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {openAccordion === 'description' && (
                <div className="pb-4 space-y-3 text-reckless-muted leading-relaxed">
                  <p>{product.description}</p>
                  <p className="text-reckless-offwhite font-bold">{product.fitDetails}</p>
                </div>
              )}
            </div>

            {/* Materials & Fabric */}
            <div>
              <button
                onClick={() => setOpenAccordion(openAccordion === 'material' ? '' : 'material')}
                className="w-full py-3 flex justify-between items-center text-left font-display font-bold uppercase tracking-wider text-white"
              >
                <span>FABRIC & CRAFTSMANSHIP</span>
                {openAccordion === 'material' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {openAccordion === 'material' && (
                <div className="pb-4 space-y-2 text-reckless-muted leading-relaxed">
                  <p className="text-white">{product.material}</p>
                  <p>Milled in Egypt using premium long-staple organic cotton. Pre-shrunk and treated with custom enzyme washes.</p>
                </div>
              )}
            </div>

            {/* Care Instructions */}
            <div>
              <button
                onClick={() => setOpenAccordion(openAccordion === 'care' ? '' : 'care')}
                className="w-full py-3 flex justify-between items-center text-left font-display font-bold uppercase tracking-wider text-white"
              >
                <span>CARE INSTRUCTIONS</span>
                {openAccordion === 'care' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {openAccordion === 'care' && (
                <ul className="pb-4 space-y-1.5 text-reckless-muted list-disc list-inside">
                  {product.careInstructions.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="border-t border-white/10 pt-12 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-reckless-acid" />
              <span className="font-mono text-xs text-reckless-acid uppercase tracking-widest">
                COMMUNITY FEEDBACK
              </span>
            </div>
            <h2 className="font-display font-black text-2xl uppercase tracking-wider text-white mt-1">
              VERIFIED BUYER REVIEWS ({product.reviews.length})
            </h2>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs bg-reckless-dark p-3 border border-white/10">
            <span className="text-reckless-acid font-bold text-lg">{product.rating} / 5</span>
            <span className="text-reckless-muted">Based on verified purchases</span>
          </div>
        </div>

        {/* Reviews List */}
        {product.reviews.length === 0 ? (
          <div className="p-8 border border-white/10 text-center font-mono text-xs text-reckless-muted bg-reckless-card">
            No customer reviews posted yet for this limited release. Reviews are verified automatically upon delivery.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-6 bg-reckless-card border border-white/10 space-y-3 font-mono text-xs"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-1.5 text-reckless-acid mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'opacity-20'}`}
                        />
                      ))}
                    </div>
                    <h4 className="font-display font-bold text-sm uppercase text-white">
                      {rev.title}
                    </h4>
                  </div>
                  <span className="text-[10px] text-reckless-muted">{rev.createdAt}</span>
                </div>

                <p className="text-reckless-offwhite leading-relaxed">{rev.comment}</p>

                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[11px]">
                  <span className="text-white font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-reckless-acid" />
                    {rev.userName}
                  </span>
                  {rev.fitFeedback && (
                    <span className="text-reckless-muted">
                      Fit: <span className="text-white">{rev.fitFeedback}</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Related Products / "COMPLETE THE LOOK" */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-white/10 pt-12 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-black text-2xl uppercase tracking-wider text-white">
              COMPLETE THE LOOK
            </h2>
            <button
              onClick={() => onNavigate('shop')}
              className="font-mono text-xs text-reckless-acid hover:underline uppercase"
            >
              VIEW ALL
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} onNavigate={onNavigate} />
            ))}
          </div>
        </section>
      )}

      {/* Size Guide Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        category={product.category}
      />
    </div>
  );
};
