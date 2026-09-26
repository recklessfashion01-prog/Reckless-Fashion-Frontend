import React, { useEffect, useState } from 'react';
import { ArrowRight, Flame } from 'lucide-react';
import { Collection } from '../../types/product';
import { productService } from '../../services/productService';

interface CollectionsPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({ onNavigate }) => {
  const [collections, setCollections] = useState<Collection[]>([]);

  useEffect(() => {
    productService.getCollections().then(setCollections);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="border-b border-white/10 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-reckless-muted uppercase mb-1">
          <button onClick={() => onNavigate('home')} className="hover:text-white">HOME</button>
          <span>/</span>
          <span className="text-white">COLLECTIONS</span>
        </div>
        <h1 className="font-bebas text-5xl sm:text-6xl md:text-7xl uppercase text-white font-extrabold tracking-wider leading-none">
          SEASONAL DROPS & CAPSULES
        </h1>
        <p className="font-mono text-xs text-reckless-muted mt-2 uppercase max-w-xl">
          Each RECKLESS drop is designed around a distinct subversive concept with custom-milled heavyweight textiles.
        </p>
      </div>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {collections.map((col) => (
          <div
            key={col.id}
            onClick={() => onNavigate('collection-detail', { slug: col.slug })}
            className="group relative aspect-[16/10] bg-reckless-card border border-white/10 hover:border-white transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-end p-6 sm:p-8"
          >
            <img
              src={col.bannerImage}
              alt={col.name}
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out filter brightness-65 group-hover:brightness-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            <div className="relative z-10 space-y-2">
              <span className="stamp-badge border-reckless-acid/60 text-reckless-acid bg-black/80">
                {col.tagline}
              </span>
              <h2 className="font-bebas text-3xl sm:text-4xl uppercase text-white tracking-wider">
                {col.name}
              </h2>
              <p className="font-mono text-xs text-reckless-muted line-clamp-2 max-w-md">
                {col.description}
              </p>
              <div className="pt-2 flex items-center gap-2 font-mono text-xs text-reckless-offwhite group-hover:text-reckless-acid uppercase font-bold">
                <span>VIEW DROP PIECES ({col.itemCount})</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
