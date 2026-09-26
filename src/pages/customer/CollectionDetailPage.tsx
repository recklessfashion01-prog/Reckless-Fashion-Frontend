import React, { useEffect, useState } from 'react';
import { ArrowRight, Sparkles, Flame, SlidersHorizontal } from 'lucide-react';
import { Collection, Product } from '../../types/product';
import { productService } from '../../services/productService';
import { useInventory } from '../../context/InventoryContext';
import { ProductCard } from '../../components/customer/ProductCard';

interface CollectionDetailPageProps {
  slug: string;
  onNavigate: (page: string, params?: any) => void;
}

export const CollectionDetailPage: React.FC<CollectionDetailPageProps> = ({ slug, onNavigate }) => {
  const { products } = useInventory();
  const [collection, setCollection] = useState<Collection | undefined>(undefined);

  useEffect(() => {
    productService.getCollectionBySlug(slug).then(setCollection);
  }, [slug]);

  if (!collection) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center font-mono text-reckless-muted">
        LOADING COLLECTION ARCHIVE...
      </div>
    );
  }

  // Filter products matching this collection
  const collectionProducts = products.filter(
    (p) =>
      p.isActive &&
      (p.collection.toLowerCase().includes(collection.slug.replace('-', ' ').toLowerCase()) ||
        p.collection.toLowerCase().includes(collection.name.toLowerCase()) ||
        (collection.slug === 'drop-01' && p.collection === 'DROP 01') ||
        (collection.slug === 'drop-02' && p.collection === 'DROP 02'))
  );

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Banner */}
      <div className="relative aspect-[21/9] min-h-[360px] bg-reckless-black border-b border-white/10 flex items-center justify-center p-6 sm:p-12 overflow-hidden">
        <img
          src={collection.bannerImage}
          alt={collection.name}
          className="absolute inset-0 w-full h-full object-cover filter brightness-50 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-reckless-black via-black/40 to-transparent" />

        <div className="relative z-10 max-w-3xl text-center space-y-4">
          <span className="stamp-badge border-reckless-acid text-reckless-acid bg-black/80">
            {collection.tagline}
          </span>
          <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl uppercase text-white font-extrabold tracking-wider leading-none">
            {collection.name}
          </h1>
          <p className="font-mono text-xs sm:text-sm text-reckless-offwhite max-w-xl mx-auto leading-relaxed">
            {collection.description}
          </p>
        </div>
      </div>

      {/* Products Grid Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex justify-between items-center border-b border-white/10 pb-4">
          <div>
            <h2 className="font-display font-black text-2xl uppercase tracking-wider text-white">
              COLLECTION PIECES ({collectionProducts.length})
            </h2>
            <p className="font-mono text-xs text-reckless-muted uppercase">
              RELEASE DATE: {collection.releaseDate} /// CASH ON DELIVERY
            </p>
          </div>

          <button
            onClick={() => onNavigate('collections')}
            className="font-mono text-xs text-reckless-acid hover:underline uppercase"
          >
            ALL COLLECTIONS
          </button>
        </div>

        {collectionProducts.length === 0 ? (
          <div className="p-12 border border-white/10 bg-reckless-card text-center font-mono text-xs text-reckless-muted">
            All pieces from this drop are currently archived or in limited production run.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {collectionProducts.map((p) => (
              <ProductCard key={p.id} product={p} onNavigate={onNavigate} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
