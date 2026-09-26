import React from 'react';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useInventory } from '../../context/InventoryContext';
import { ProductCard } from '../../components/customer/ProductCard';

interface WishlistPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({ onNavigate }) => {
  const { wishlist, toggleWishlist, openQuickView } = useStore();
  const { products } = useInventory();

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-reckless-muted uppercase mb-1">
            <button onClick={() => onNavigate('home')} className="hover:text-white">HOME</button>
            <span>/</span>
            <span className="text-white">SAVED WISHLIST</span>
          </div>
          <h1 className="font-bebas text-4xl sm:text-5xl uppercase text-white font-extrabold tracking-wider leading-none">
            SAVED STREETWEAR PIECES ({savedProducts.length})
          </h1>
        </div>

        {savedProducts.length > 0 && (
          <button
            onClick={() => onNavigate('shop')}
            className="streetwear-btn-outline py-2.5 px-5 text-xs self-start sm:self-auto"
          >
            CONTINUE SHOPPING
          </button>
        )}
      </div>

      {/* Grid or Empty */}
      {savedProducts.length === 0 ? (
        <div className="py-24 text-center space-y-4 border border-white/10 p-8 bg-reckless-card">
          <div className="w-16 h-16 border border-white/20 flex items-center justify-center mx-auto text-reckless-muted">
            <Heart className="w-8 h-8 opacity-40" />
          </div>
          <h2 className="font-display font-bold text-xl uppercase text-white">YOUR WISHLIST IS EMPTY</h2>
          <p className="font-mono text-xs text-reckless-muted max-w-sm mx-auto">
            Save limited edition drops and archive pieces here to easily track restocks and add to bag.
          </p>
          <button
            onClick={() => onNavigate('shop')}
            className="streetwear-btn-primary text-xs py-3.5 px-8 mt-2"
          >
            EXPLORE NEW DROP
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {savedProducts.map((p) => (
            <div key={p.id} className="relative group">
              <ProductCard product={p} onNavigate={onNavigate} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
