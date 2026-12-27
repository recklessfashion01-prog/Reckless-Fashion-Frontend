import React, { useState, useEffect, useRef } from 'react';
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
  Link2,
  Check,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';
import { ImageGallery } from '../../components/customer/ImageGallery';
import { VariantSelector } from '../../components/customer/VariantSelector';
import { SizeGuideModal } from '../../components/common/SizeGuideModal';
import { ProductCard } from '../../components/customer/ProductCard';
import { ReviewFormModal } from '../../components/customer/ReviewFormModal';
import { Product, ProductSize, ProductVariant } from '../../types/product';
import { productService } from '../../services/productService';
import { useStore } from '../../context/StoreContext';
import { useInventory } from '../../context/InventoryContext';
import { useAuth } from '../../context/AuthContext';
import { trackViewContent } from '../../utils/metaPixel';
import { resetDocumentTitle, shareProduct } from '../../utils/navigation';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (page: string, params?: any) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug, onNavigate }) => {
  const { products, refreshProducts } = useInventory();
  const { addToCart, toggleWishlist, isInWishlist, showToast } = useStore();
  const { user } = useAuth();

  const cachedProduct = products.find(
    (p) => p.slug.toLowerCase() === slug.toLowerCase() || p.id.toLowerCase() === slug.toLowerCase()
  );

  const [product, setProduct] = useState<Product | undefined>(cachedProduct);
  const [isLoadingProduct, setIsLoadingProduct] = useState<boolean>(!cachedProduct);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [selectedColor, setSelectedColor] = useState<string>(cachedProduct?.colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState<ProductSize>(cachedProduct?.sizes[0] || 'M');
  const [quantity, setQuantity] = useState<number>(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState<boolean>(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState<boolean>(false);

  // Accordion open states
  const [openAccordion, setOpenAccordion] = useState<string>('description');
  const hasTrackedViewRef = useRef<string | null>(null);
  const copiedTimeoutRef = useRef<number | null>(null);
  const userRef = useRef(user);
  userRef.current = user;

  // Hydrate immediately from in-memory inventory if already available, then silently refresh from API
  useEffect(() => {
    let isCancelled = false;
    const match = products.find(
      (p) => p.slug.toLowerCase() === slug.toLowerCase() || p.id.toLowerCase() === slug.toLowerCase()
    );

    setCopiedLink(false);
    if (match) {
      setProduct(match);
      setSelectedColor(match.colors[0]?.name || '');
      setSelectedSize(match.sizes[0] || 'M');
      setQuantity(1);
      setIsLoadingProduct(false);
    } else {
      setProduct(undefined);
      setIsLoadingProduct(true);
    }

    productService.getProductBySlug(slug).then((p) => {
      if (isCancelled) return;

      if (p) {
        setProduct(p);
        setSelectedColor((prev) =>
          p.colors.some((c) => c.name === prev) ? prev : p.colors[0]?.name || ''
        );
        setSelectedSize((prev) => (p.sizes.includes(prev) ? prev : p.sizes[0] || 'M'));
        if (!match) {
          setQuantity(1);
        }

        // Track customer interest / product view (only once per unique product visit)
        if (hasTrackedViewRef.current !== p.id) {
          hasTrackedViewRef.current = p.id;
          trackViewContent({
            id: p.id,
            name: p.name,
            category: p.category,
            price: p.price,
            salePrice: p.salePrice,
          });
          productService.recordProductView(p.id, {
            userId: userRef.current?.id,
            userName: userRef.current?.name,
            userEmail: userRef.current?.email,
            source: 'Product Detail Storefront',
          }).catch(() => {});
        }
      } else if (!match) {
        setProduct(undefined);
      }

      setIsLoadingProduct(false);
    });

    return () => {
      isCancelled = true;
    };
  }, [slug]);

  // Update browser tab title for the active product
  useEffect(() => {
    if (product?.name) {
      document.title = `${product.name} — RECKLESS`;
    }
    return () => {
      resetDocumentTitle();
    };
  }, [product?.name]);

  useEffect(() => {
    return () => {
      if (copiedTimeoutRef.current) {
        window.clearTimeout(copiedTimeoutRef.current);
      }
    };
  }, []);

  if (isLoadingProduct) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center font-mono">
        <p className="text-reckless-muted">LOADING PRODUCT ARCHIVE...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center font-mono space-y-6">
        <AlertCircle className="w-10 h-10 text-reckless-accent mx-auto" />
        <div className="space-y-2">
          <h1 className="font-display font-black text-2xl uppercase tracking-wider text-white">
            PRODUCT NOT FOUND
          </h1>
          <p className="text-xs text-reckless-muted">
            This piece may have been removed or the link is no longer valid.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            onClick={() => onNavigate('shop')}
            className="streetwear-btn-primary px-6 py-3 text-xs tracking-widest"
          >
            BROWSE SHOP
          </button>
          <button
            onClick={() => onNavigate('home')}
            className="streetwear-btn-outline px-6 py-3 text-xs tracking-widest"
          >
            BACK TO HOME
          </button>
        </div>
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
    addToCart(product, selectedColor, selectedColorObj?.hex || '#000000', selectedSize, quantity);
  };

  const triggerCopiedIndicator = () => {
    setCopiedLink(true);
    if (copiedTimeoutRef.current) {
      window.clearTimeout(copiedTimeoutRef.current);
    }
    copiedTimeoutRef.current = window.setTimeout(() => {
      setCopiedLink(false);
    }, 2500);
  };

  const handleCopyLink = async () => {
    const result = await shareProduct(product, { preferNativeShare: false });
    if (result.status === 'copied') {
      triggerCopiedIndicator();
      showToast('Link Copied', 'Direct product link copied — ready to paste in your post!', 'success');
    } else {
      showToast('Copy Failed', 'Could not copy link automatically. Copy it from the address bar.', 'error');
    }
  };

  const handleShare = async () => {
    const result = await shareProduct(product, { preferNativeShare: true });
    if (result.status === 'copied') {
      triggerCopiedIndicator();
      showToast('Link Copied', 'Direct product link copied — ready to paste in your post!', 'success');
    } else if (result.status === 'failed') {
      showToast('Share Failed', 'Could not share or copy link automatically.', 'error');
    }
  };

  // Approved reviews for customer view (admin moderates visibility)
  const approvedReviews = (product.reviews || []).filter((r) => r.isApproved);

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

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleCopyLink}
            className={`flex items-center gap-1.5 transition-colors ${
              copiedLink ? 'text-reckless-acid font-bold' : 'hover:text-white'
            }`}
            title="Copy direct product URL"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'COPIED' : 'COPY LINK'}</span>
          </button>

          <button
            onClick={handleShare}
            className="hover:text-white flex items-center gap-1.5 transition-colors"
            title="Share product"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>SHARE</span>
          </button>
        </div>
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
              {approvedReviews.length > 0 ? (
                <>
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
                  <span className="text-white font-bold">{product.rating.toFixed(1)}</span>
                  <span>({approvedReviews.length} verified {approvedReviews.length === 1 ? 'review' : 'reviews'})</span>
                </>
              ) : (
                <span className="text-reckless-muted">★ No reviews yet — be the first to review</span>
              )}
            </div>
          </div>

          {/* Pricing */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 py-3 border-y border-white/10 font-mono">
            <span className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              {product.salePrice || product.price} EGP
            </span>
            {product.salePrice && product.salePrice < product.price && (
              <>
                <span className="text-lg text-reckless-muted line-through decoration-white/40">
                  {product.price} EGP
                </span>
                <span className="inline-flex items-center px-2.5 py-1 bg-reckless-acid text-black font-black text-xs uppercase tracking-wider">
                  -{Math.round(((product.price - product.salePrice) / product.price) * 100)}% OFF
                </span>
                <span className="inline-flex items-center px-2.5 py-1 border border-white/20 bg-white/5 text-reckless-offwhite text-xs font-bold uppercase tracking-wider">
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
                title="Save to wishlist"
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
              </button>

              <button
                onClick={handleCopyLink}
                className={`p-4 border transition-colors ${
                  copiedLink
                    ? 'border-reckless-acid text-reckless-acid bg-reckless-acid/10'
                    : 'border-white/20 text-reckless-offwhite hover:border-white'
                }`}
                aria-label="Copy product share link"
                title="Copy direct product link"
              >
                {copiedLink ? <Check className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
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
              VERIFIED BUYER REVIEWS ({approvedReviews.length})
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 font-mono text-xs bg-reckless-dark p-3 border border-white/10">
              <span className="text-reckless-acid font-bold text-lg">
                {approvedReviews.length > 0 ? product.rating : '—'} / 5
              </span>
              <span className="text-reckless-muted">
                {approvedReviews.length > 0
                  ? `Based on ${approvedReviews.length} verified ${approvedReviews.length === 1 ? 'review' : 'reviews'}`
                  : 'Be the first to review'}
              </span>
            </div>

            <button
              onClick={() => setIsReviewModalOpen(true)}
              className="px-4 py-3 bg-reckless-acid text-black font-mono font-bold text-xs uppercase tracking-wider hover:bg-white transition-all shadow-md flex items-center gap-2"
            >
              <Star className="w-4 h-4 fill-current" />
              <span>LEAVE A REVIEW</span>
            </button>
          </div>
        </div>

        {/* Reviews List */}
        {approvedReviews.length === 0 ? (
          <div className="p-8 border border-white/10 text-center font-mono text-xs text-reckless-muted bg-reckless-card space-y-3">
            <p>No customer reviews published yet for this piece.</p>
            <p className="text-[11px] text-reckless-offwhite">
              Have you experienced this piece? Be the first to share your fit & styling feedback!
            </p>
            <div>
              <button
                onClick={() => setIsReviewModalOpen(true)}
                className="mt-2 inline-flex items-center gap-2 px-4 py-2 border border-reckless-acid text-reckless-acid hover:bg-reckless-acid hover:text-black font-mono text-xs uppercase transition-colors"
              >
                <Star className="w-3.5 h-3.5" />
                <span>WRITE THE FIRST REVIEW</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {approvedReviews.map((rev) => (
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

                {rev.images && rev.images.length > 0 && (
                  <div className="flex gap-2 pt-1 overflow-x-auto">
                    {rev.images.map((img, idx) => (
                      <div key={idx} className="w-16 h-16 border border-white/10 bg-black shrink-0 overflow-hidden">
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}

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

      {/* Customer Review Form Modal */}
      {isReviewModalOpen && (
        <ReviewFormModal
          isOpen={isReviewModalOpen}
          onClose={() => setIsReviewModalOpen(false)}
          productId={product.id}
          productName={product.name}
          onReviewSubmitted={async () => {
            const updated = await productService.getProductBySlug(slug);
            if (updated) setProduct(updated);
            await refreshProducts();
          }}
        />
      )}
    </div>
  );
};
