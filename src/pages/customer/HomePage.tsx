import React, { useEffect, useState } from 'react';
import { ArrowRight, Flame, Sparkles, ShieldCheck, Truck, RotateCcw, ChevronRight, Eye, Play } from 'lucide-react';
import { useInventory } from '../../context/InventoryContext';
import { ProductCard } from '../../components/customer/ProductCard';
import { Category } from '../../types/product';
import { productService } from '../../services/productService';

interface HomePageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { products, categories: allCategories } = useInventory();

  const activeCategories = allCategories.filter((c) => c.isActive);
  const newDropProducts = products.filter((p) => p.isNewArrival && p.isActive).slice(0, 4);
  const bestSellerProducts = products.filter((p) => p.isBestSeller && p.isActive).slice(0, 4);

  return (
    <div className="space-y-20 pb-20">
      {/* 1. FULL-SCREEN HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden border-b border-white/10 bg-reckless-black">
        {/* Background Editorial Imagery with Grain & Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=75&fm=webp"
            alt="RECKLESS Streetwear Drop"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center filter brightness-60 contrast-110 scale-105 animate-float"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-reckless-black via-black/40 to-black/60" />
          <div className="absolute inset-0 bg-texture-overlay pointer-events-none" />
        </div>

        {/* Hero Content Overlay */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center space-y-6 pt-12">
          {/* Release Stamp */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-black/80 border border-reckless-acid/50 text-reckless-acid font-mono text-xs uppercase tracking-widest backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-reckless-acid animate-ping" />
            <span>DROP 01 CAPSULE IS NOW LIVE /// CASH ON DELIVERY</span>
          </div>

          {/* Huge Brand Typography */}
          <div className="space-y-2">
            <h1 className="font-bebas text-6xl sm:text-8xl md:text-9xl lg:text-[11rem] tracking-wider text-white font-extrabold uppercase leading-[0.85] select-none drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
              RECKLESS
            </h1>
            <p className="font-display font-black text-xl sm:text-3xl md:text-4xl text-reckless-offwhite tracking-[0.25em] uppercase">
              LOUD. YOUNG. RECKLESS.
            </p>
          </div>

          <p className="max-w-xl font-mono text-xs sm:text-sm text-reckless-muted uppercase tracking-wider leading-relaxed">
            Deconstructed silhouettes. Heavyweight 450 GSM fabrics. Hand-distressed washes made for the underground.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 w-full sm:w-auto">
            <button
              onClick={() => onNavigate('shop', { filter: 'new' })}
              className="w-full sm:w-auto streetwear-btn-primary py-4 px-10 text-sm flex items-center justify-center gap-3 group shadow-2xl"
            >
              <span>SHOP THE DROP</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('collections', { slug: 'drop-01' })}
              className="w-full sm:w-auto streetwear-btn-outline py-4 px-8 text-sm flex items-center justify-center gap-2"
            >
              <span>EXPLORE LOOKBOOK</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar Indicators */}
        <div className="absolute bottom-6 inset-x-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-xs font-mono text-reckless-muted z-10">
          <div className="hidden sm:flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-reckless-acid rounded-full" />
            <span>HEAVYWEIGHT 450 GSM FRENCH TERRY</span>
          </div>
          <div className="mx-auto sm:mx-0">
            <span>SCROLL DOWN TO DISCOVER</span>
          </div>
          <div className="hidden sm:block">
            <span>CAIRO, EG /// EDITION 2026</span>
          </div>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="font-mono text-xs text-reckless-acid uppercase tracking-widest block">
              CATALOG ARCHIVES
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-wider text-white">
              FEATURED CATEGORIES
            </h2>
          </div>
          <button
            onClick={() => onNavigate('shop')}
            className="font-mono text-xs text-reckless-offwhite hover:text-reckless-acid flex items-center gap-1.5 transition-colors uppercase self-start md:self-auto"
          >
            <span>VIEW COMPLETE CATALOG</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {activeCategories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onNavigate('shop', { category: cat.name })}
              className="group relative aspect-[3/4] bg-reckless-card border border-white/10 overflow-hidden cursor-pointer hover:border-white transition-all duration-300 flex flex-col justify-end p-5"
            >
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out filter brightness-75 group-hover:brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              <div className="relative z-10 space-y-1">
                <span className="font-mono text-[10px] text-reckless-acid uppercase block">
                  {cat.itemCount} PIECES
                </span>
                <h3 className="font-display font-black text-xl text-white uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  {cat.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. NEW DROP SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-reckless-acid" />
              <span className="font-mono text-xs text-reckless-acid uppercase tracking-widest">
                JUST ARRIVED
              </span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-wider text-white mt-1">
              NEW DROP 01 PIECES
            </h2>
          </div>
          <button
            onClick={() => onNavigate('shop', { filter: 'new' })}
            className="streetwear-btn-outline py-2.5 px-5 text-xs flex items-center gap-2 self-start md:self-auto"
          >
            <span>SHOP ALL NEW ARRIVALS</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {newDropProducts.map((p) => (
            <ProductCard key={p.id} product={p} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {/* 4. COLLECTION BANNER SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative aspect-[16/9] md:aspect-[21/9] bg-reckless-dark border border-white/20 overflow-hidden flex items-center p-6 sm:p-12 md:p-16">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=75&fm=webp"
            alt="DROP 01 NO RULES"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover filter brightness-50 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />

          <div className="relative z-10 max-w-lg space-y-4">
            <span className="stamp-badge border-reckless-acid text-reckless-acid bg-black/80">
              DROP 01 CAPSULE
            </span>
            <h2 className="font-bebas text-4xl sm:text-6xl md:text-7xl uppercase text-white font-extrabold leading-none tracking-wider">
              NO RULES.<br />NO LIMITS.
            </h2>
            <p className="font-mono text-xs sm:text-sm text-reckless-offwhite leading-relaxed">
              Designed for midnight wanderers and concrete rebels. High-density embroidery, custom metal hardware, and heavy French Terry fleece.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('collection-detail', { slug: 'drop-01' })}
                className="streetwear-btn-primary py-3.5 px-8 text-xs flex items-center gap-2 group"
              >
                <span>EXPLORE COLLECTION</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BEST SELLERS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-reckless-accent" />
              <span className="font-mono text-xs text-reckless-accent uppercase tracking-widest">
                UNDERGROUND FAVORITES
              </span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-wider text-white mt-1">
              BEST SELLERS
            </h2>
          </div>
          <button
            onClick={() => onNavigate('shop', { sort: 'best-selling' })}
            className="streetwear-btn-outline py-2.5 px-5 text-xs flex items-center gap-2 self-start md:self-auto"
          >
            <span>SHOP ALL BEST SELLERS</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {bestSellerProducts.map((p) => (
            <ProductCard key={p.id} product={p} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {/* 6. BRAND STATEMENT SECTION */}
      <section className="border-y border-white/10 bg-reckless-dark py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="flex items-center justify-center">
            <div className="h-32 sm:h-44 w-32 sm:w-44 flex items-center justify-center">
              <img
                src="/reckless-symbol-white.png"
                alt="RECKLESS Emblem"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain filter drop-shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:scale-105 transition-transform duration-500 select-none"
              />
            </div>
          </div>

          <h2 className="font-bebas text-4xl sm:text-6xl md:text-7xl uppercase text-white font-extrabold tracking-wider leading-none">
            WE DON'T FOLLOW TRENDS.<br />
            <span className="text-reckless-acid">WE CREATE OUR OWN.</span>
          </h2>

          <p className="max-w-2xl mx-auto font-mono text-xs sm:text-sm text-reckless-muted uppercase tracking-wider leading-relaxed">
            RECKLESS was born from raw street culture. Every drop is crafted in limited numbers, using uncompromising heavyweight textiles, signature crackle prints, and boxy fits engineered to withstand daily wear on the concrete.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 max-w-3xl mx-auto text-left">
            <div className="p-4 border border-white/10 bg-black/40">
              <span className="font-bebas text-3xl text-white block font-bold">450 GSM</span>
              <span className="font-mono text-[10px] text-reckless-muted uppercase">HEAVYWEIGHT FLEECE</span>
            </div>
            <div className="p-4 border border-white/10 bg-black/40">
              <span className="font-bebas text-3xl text-white block font-bold">100% COD</span>
              <span className="font-mono text-[10px] text-reckless-muted uppercase">PAY ON DELIVERY</span>
            </div>
            <div className="p-4 border border-white/10 bg-black/40">
              <span className="font-bebas text-3xl text-white block font-bold">LIMITED</span>
              <span className="font-mono text-[10px] text-reckless-muted uppercase">NUMBERED RUNS</span>
            </div>
            <div className="p-4 border border-white/10 bg-black/40">
              <span className="font-bebas text-3xl text-white block font-bold">14 DAYS</span>
              <span className="font-mono text-[10px] text-reckless-muted uppercase">EASY EXCHANGES</span>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-center">
            <button
              onClick={() => onNavigate('about')}
              className="streetwear-btn-outline py-3.5 px-8 text-xs flex items-center justify-center gap-2 group hover:border-reckless-acid hover:text-reckless-acid transition-all"
            >
              <span>LEARN THE FULL RECKLESS STORY /// ABOUT US</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
