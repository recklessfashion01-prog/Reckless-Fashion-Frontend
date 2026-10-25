import React from 'react';
import {
  ShieldCheck,
  Flame,
  Truck,
  RotateCcw,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Layers,
  Scissors,
  CheckCircle2,
  Instagram,
  Music2,
  MapPin,
  Clock,
  Shirt,
  MessageCircle
} from 'lucide-react';
import { WhatsAppIcon } from '../../components/common/WhatsAppIcon';

interface AboutUsPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-reckless-black text-reckless-offwhite space-y-24 pb-28">
      {/* 1. HERO HEADER SECTION */}
      <section className="relative pt-12 pb-20 md:py-28 overflow-hidden border-b border-white/10 bg-gradient-to-b from-reckless-dark via-reckless-black to-reckless-black">
        {/* Subtle Background Glow & Pattern */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-reckless-acid/5 rounded-full blur-[140px]" />
          <div className="absolute inset-0 bg-texture-overlay opacity-30" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs font-mono text-reckless-muted uppercase tracking-widest mb-8">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-white transition-colors"
            >
              HOME
            </button>
            <span>/</span>
            <span className="text-reckless-acid">ABOUT US</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Brand Hero Typography */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-black/80 border border-reckless-acid/40 text-reckless-acid font-mono text-xs uppercase tracking-widest backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-reckless-acid animate-ping" />
                <span>ORIGIN ARCHIVE /// CAIRO, EGYPT</span>
              </div>

              <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl tracking-wider text-white font-black uppercase leading-[0.9]">
                LOUD. YOUNG.<br />
                <span className="text-reckless-acid">RECKLESS.</span>
              </h1>

              <p className="font-display font-bold text-lg sm:text-xl text-reckless-offwhite uppercase tracking-wider">
                WE DIDN’T COME TO FIT IN. WE CAME TO DISRUPT.
              </p>

              <p className="font-mono text-xs sm:text-sm text-reckless-muted uppercase tracking-wider leading-relaxed max-w-2xl">
                Born out of Cairo’s nocturnal street culture, RECKLESS is an independent Egyptian streetwear label built on raw individuality, uncompromising heavyweight textiles, and rebellious silhouettes. We reject disposable fast fashion in favor of collectible, limited-run garments designed to live on the concrete.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => onNavigate('shop', { filter: 'new' })}
                  className="streetwear-btn-primary py-3.5 px-8 text-xs flex items-center gap-3 group shadow-2xl"
                >
                  <span>SHOP LATEST DROP</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onNavigate('collections')}
                  className="streetwear-btn-outline py-3.5 px-7 text-xs flex items-center gap-2"
                >
                  <span>VIEW LOOKBOOKS</span>
                </button>
              </div>
            </div>

            {/* Right Column: Complete Uncut Emblem Display with Ambient Frame */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="relative w-full max-w-md aspect-square bg-reckless-dark/80 border border-white/15 p-8 sm:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-sm group flex flex-col items-center justify-center">
                {/* Decorative Tech Corners */}
                <span className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-reckless-acid" />
                <span className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-reckless-acid" />
                <span className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-reckless-acid" />
                <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-reckless-acid" />

                {/* Subtitle Stamp */}
                <div className="w-full flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-reckless-muted mb-4 border-b border-white/10 pb-2">
                  <span>OFFICIAL INSIGNIA</span>
                  <span className="text-reckless-acid">EST. 2026</span>
                </div>

                {/* The Complete Uncut Logo Emblem */}
                <div className="w-full h-full max-w-[280px] max-h-[280px] sm:max-w-[320px] sm:max-h-[320px] flex items-center justify-center relative my-auto">
                  <img
                    src="/reckless-symbol-white.png"
                    alt="RECKLESS Complete Official Emblem"
                    className="w-full h-full object-contain filter drop-shadow-[0_0_24px_rgba(255,255,255,0.25)] group-hover:scale-105 group-hover:drop-shadow-[0_0_32px_rgba(216,255,0,0.4)] transition-all duration-500 select-none"
                  />
                </div>

                {/* Bottom Tagline */}
                <div className="w-full text-center border-t border-white/10 pt-3 mt-4">
                  <span className="font-bebas text-lg tracking-[0.25em] text-white block">
                    RECKLESS STREETWEAR
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.35em] text-reckless-acid block mt-0.5">
                    LOUD • YOUNG • RECKLESS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MANIFESTO & THE STORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Quote Card */}
          <div className="lg:col-span-5 bg-reckless-dark border border-white/15 p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-reckless-acid/5 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-6">
              <span className="font-mono text-xs text-reckless-acid uppercase tracking-widest block">
                /// THE RECKLESS MANIFESTO
              </span>

              <blockquote className="font-bebas text-3xl sm:text-4xl text-white tracking-wide uppercase leading-tight">
                “WE DON’T FOLLOW RUNWAY CALENDARS OR MASS TRENDS. WE DESIGN FOR THE UNDERGROUND REBELS WHO CARVE THEIR OWN PATH.”
              </blockquote>

              <p className="font-mono text-xs text-reckless-muted uppercase tracking-wider leading-relaxed">
                The streets of Cairo are electric, unfiltered, and relentlessly alive. We wanted garments that embody that exact pulse—heavyweight hoodies that drop heavy on the shoulders, oversized tees with boxy structure, and graphics that hit with raw conviction.
              </p>
            </div>

            <div className="pt-8 border-t border-white/10 mt-8 flex items-center justify-between">
              <div>
                <span className="font-display font-bold text-sm tracking-wider text-white block">
                  RECKLESS CREATIVE COLLECTIVE
                </span>
                <span className="font-mono text-[10px] text-reckless-muted uppercase">
                  HELIOPOLIS / MAADI / CAIRO
                </span>
              </div>
              <div className="w-10 h-10 border border-white/20 flex items-center justify-center font-mono text-xs text-reckless-acid font-bold">
                RC
              </div>
            </div>
          </div>

          {/* Right Narrative Breakdown */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="font-mono text-xs text-reckless-acid uppercase tracking-widest block">
                ABOUT THE BRAND
              </span>
              <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-wider text-white">
                THE SYMBOL OF UNRULY INDIVIDUALITY
              </h2>
              <p className="text-reckless-offwhite text-sm sm:text-base leading-relaxed font-body">
                Our signature emblem—the handcrafted distressed brushstroke <strong className="text-white font-bold">R</strong>—is not just a graphic. It is a badge of honor. Inspired by graffiti drips, skate grip tape, and midnight Cairo concrete, each line is raw and uninhibited. No polished corporate perfection. No sterile lines. Just pure, visceral street identity.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 bg-reckless-dark/60 border border-white/10 hover:border-white/30 transition-all space-y-2">
                <div className="flex items-center gap-2 text-reckless-acid">
                  <Flame className="w-4 h-4" />
                  <span className="font-display font-bold text-sm tracking-wider uppercase">LOUD</span>
                </div>
                <p className="font-mono text-xs text-reckless-muted uppercase tracking-wider leading-relaxed">
                  Bold typography, striking high-density screenprints, and high-contrast visuals that command presence wherever you step.
                </p>
              </div>

              <div className="p-6 bg-reckless-dark/60 border border-white/10 hover:border-white/30 transition-all space-y-2">
                <div className="flex items-center gap-2 text-reckless-acid">
                  <Sparkles className="w-4 h-4" />
                  <span className="font-display font-bold text-sm tracking-wider uppercase">YOUNG</span>
                </div>
                <p className="font-mono text-xs text-reckless-muted uppercase tracking-wider leading-relaxed">
                  Fuelled by youth culture, underground music, skateboarding, and the creative wave shaping the Middle East.
                </p>
              </div>

              <div className="p-6 bg-reckless-dark/60 border border-white/10 hover:border-white/30 transition-all space-y-2 sm:col-span-2">
                <div className="flex items-center gap-2 text-reckless-acid">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="font-display font-bold text-sm tracking-wider uppercase">RECKLESS</span>
                </div>
                <p className="font-mono text-xs text-reckless-muted uppercase tracking-wider leading-relaxed">
                  Unapologetic fearlessness. Taking creative risks, pushing heavyweight fabric boundaries, and never compromising on garment construction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUR CORE CRAFT PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="font-mono text-xs text-reckless-acid uppercase tracking-widest block">
            HOW WE CONSTRUCT EVERY GARMENT
          </span>
          <h2 className="font-bebas text-4xl sm:text-6xl uppercase tracking-wider text-white font-black">
            ENGINEERED WITHOUT COMPROMISE
          </h2>
          <p className="font-mono text-xs sm:text-sm text-reckless-muted uppercase tracking-wider leading-relaxed">
            From the raw combed cotton yarn to the anti-sag ribbed collars, here is what goes into every single RECKLESS silhouette.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Pillar 1 */}
          <div className="p-8 bg-reckless-dark border border-white/15 hover:border-reckless-acid/60 transition-all group space-y-5">
            <div className="w-12 h-12 bg-black border border-white/20 flex items-center justify-center text-reckless-acid group-hover:scale-110 transition-transform">
              <Layers className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <span className="font-mono text-[10px] text-reckless-acid uppercase tracking-widest block">
                01 /// TEXTILE
              </span>
              <h3 className="font-display font-bold text-lg uppercase tracking-wider text-white">
                450+ GSM FRENCH TERRY
              </h3>
              <p className="font-mono text-xs text-reckless-muted uppercase tracking-wider leading-relaxed">
                Ultra-dense 100% Egyptian combed cotton fleece. Heavy, warm, structural, and pre-shrunk so your fit never loses its volume.
              </p>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="p-8 bg-reckless-dark border border-white/15 hover:border-reckless-acid/60 transition-all group space-y-5">
            <div className="w-12 h-12 bg-black border border-white/20 flex items-center justify-center text-reckless-acid group-hover:scale-110 transition-transform">
              <Scissors className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <span className="font-mono text-[10px] text-reckless-acid uppercase tracking-widest block">
                02 /// SILHOUETTE
              </span>
              <h3 className="font-display font-bold text-lg uppercase tracking-wider text-white">
                BOXY DROP-SHOULDER CUT
              </h3>
              <p className="font-mono text-xs text-reckless-muted uppercase tracking-wider leading-relaxed">
                Engineered streetwear proportions with wide chest volume, dropped shoulder seams, and cropped body lengths for flawless stacking.
              </p>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="p-8 bg-reckless-dark border border-white/15 hover:border-reckless-acid/60 transition-all group space-y-5">
            <div className="w-12 h-12 bg-black border border-white/20 flex items-center justify-center text-reckless-acid group-hover:scale-110 transition-transform">
              <Shirt className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <span className="font-mono text-[10px] text-reckless-acid uppercase tracking-widest block">
                03 /// EXCLUSIVITY
              </span>
              <h3 className="font-display font-bold text-lg uppercase tracking-wider text-white">
                LIMITED NUMBERED DROPS
              </h3>
              <p className="font-mono text-xs text-reckless-muted uppercase tracking-wider leading-relaxed">
                We produce small, limited capsule runs. Once a size or colorway sells out, it enters the archive vault. No mass reprints.
              </p>
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="p-8 bg-reckless-dark border border-white/15 hover:border-reckless-acid/60 transition-all group space-y-5">
            <div className="w-12 h-12 bg-black border border-white/20 flex items-center justify-center text-reckless-acid group-hover:scale-110 transition-transform">
              <Truck className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <span className="font-mono text-[10px] text-reckless-acid uppercase tracking-widest block">
                04 /// TRUST
              </span>
              <h3 className="font-display font-bold text-lg uppercase tracking-wider text-white">
                100% CASH ON DELIVERY
              </h3>
              <p className="font-mono text-xs text-reckless-muted uppercase tracking-wider leading-relaxed">
                Nationwide express delivery across all Egyptian governorates with door-to-door courier cash payment and hassle-free 14-day exchanges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. VISUAL STUDIO & CRAFTSMANSHIP GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="font-mono text-xs text-reckless-acid uppercase tracking-widest block">
              STUDIO ARCHIVE
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-wider text-white">
              INSIDE THE RECKLESS LAB
            </h2>
          </div>
          <span className="font-mono text-xs text-reckless-muted uppercase">
            DESIGNED & CRAFTED IN EGYPT
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative group overflow-hidden bg-reckless-dark border border-white/15">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=80"
                alt="Textile Inspection"
                className="w-full h-full object-cover filter brightness-75 contrast-125 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-reckless-black via-black/30 to-transparent" />
            </div>
            <div className="absolute bottom-0 inset-x-0 p-6 space-y-2">
              <span className="font-mono text-[10px] text-reckless-acid uppercase tracking-widest block">
                STAGE 01
              </span>
              <h3 className="font-display font-bold text-lg uppercase tracking-wider text-white">
                FABRIC WEIGHT & KNIT INTEGRITY
              </h3>
              <p className="font-mono text-xs text-reckless-muted uppercase leading-relaxed">
                Every cotton roll undergoes wash shrinkage and tensile stress tests before cutting.
              </p>
            </div>
          </div>

          <div className="relative group overflow-hidden bg-reckless-dark border border-white/15">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1000&q=80"
                alt="Cut & Stitching"
                className="w-full h-full object-cover filter brightness-75 contrast-125 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-reckless-black via-black/30 to-transparent" />
            </div>
            <div className="absolute bottom-0 inset-x-0 p-6 space-y-2">
              <span className="font-mono text-[10px] text-reckless-acid uppercase tracking-widest block">
                STAGE 02
              </span>
              <h3 className="font-display font-bold text-lg uppercase tracking-wider text-white">
                PRECISION CUTTING & STITCHING
              </h3>
              <p className="font-mono text-xs text-reckless-muted uppercase leading-relaxed">
                Reinforced twin-needle seams, thick 1x1 rib cuffs, and industrial bar-tack anchors.
              </p>
            </div>
          </div>

          <div className="relative group overflow-hidden bg-reckless-dark border border-white/15">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80"
                alt="Streetwear Lookbook"
                className="w-full h-full object-cover filter brightness-75 contrast-125 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-reckless-black via-black/30 to-transparent" />
            </div>
            <div className="absolute bottom-0 inset-x-0 p-6 space-y-2">
              <span className="font-mono text-[10px] text-reckless-acid uppercase tracking-widest block">
                STAGE 03
              </span>
              <h3 className="font-display font-bold text-lg uppercase tracking-wider text-white">
                AUTHENTIC STREET DRAPE
              </h3>
              <p className="font-mono text-xs text-reckless-muted uppercase leading-relaxed">
                Field-tested on Cairo concrete by skaters, dancers, and creators for daily movement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BRAND STATS / NUMBERS BAR */}
      <section className="border-y border-white/10 bg-reckless-dark py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="space-y-1">
              <span className="font-bebas text-5xl sm:text-6xl text-white block font-black">
                450 GSM
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-reckless-acid block">
                HEAVYWEIGHT STANDARD
              </span>
              <span className="font-mono text-[10px] text-reckless-muted block">
                True premium density
              </span>
            </div>

            <div className="space-y-1">
              <span className="font-bebas text-5xl sm:text-6xl text-white block font-black">
                100% COD
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-reckless-acid block">
                PAY ON DELIVERY
              </span>
              <span className="font-mono text-[10px] text-reckless-muted block">
                All Egypt governorates
              </span>
            </div>

            <div className="space-y-1">
              <span className="font-bebas text-5xl sm:text-6xl text-white block font-black">
                14 DAYS
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-reckless-acid block">
                SIZE SWAP WINDOW
              </span>
              <span className="font-mono text-[10px] text-reckless-muted block">
                Hassle-free exchange policy
              </span>
            </div>

            <div className="space-y-1">
              <span className="font-bebas text-5xl sm:text-6xl text-white block font-black">
                LIMITED
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-reckless-acid block">
                CAPSULE RELEASES
              </span>
              <span className="font-mono text-[10px] text-reckless-muted block">
                Zero reprint guarantees
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. COMMUNITY CHANNELS & DIRECT CONTACT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-reckless-dark border border-white/15 p-8 sm:p-14 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="font-mono text-xs text-reckless-acid uppercase tracking-widest block">
                CONNECT DIRECTLY WITH RECKLESS
              </span>
              <h2 className="font-bebas text-3xl sm:text-5xl uppercase tracking-wider text-white">
                JOIN THE SQUAD & REACH OUR STYLING TEAM
              </h2>
              <p className="font-mono text-xs sm:text-sm text-reckless-muted uppercase tracking-wider leading-relaxed max-w-xl">
                Have questions about fit sizing, upcoming drops, courier delivery, or want to tag us in your fit pics? We are always reachable directly on our official channels.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-3">
                {/* TikTok */}
                <a
                  href="https://www.tiktok.com/@reckless.egy?_r=1&_t=ZS-9A3SbDPZvPA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-4 py-3 bg-black/60 border border-white/20 hover:border-reckless-acid text-white transition-all text-xs font-mono group"
                >
                  <Music2 className="w-4 h-4 text-reckless-acid group-hover:scale-110 transition-transform" />
                  <span className="font-bold">TIKTOK</span>
                  <span className="text-reckless-muted">@reckless.egy</span>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/reckless.egy?stkn=aHdveHFoMXFlaDVq&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-4 py-3 bg-black/60 border border-white/20 hover:border-pink-500 text-white transition-all text-xs font-mono group"
                >
                  <Instagram className="w-4 h-4 text-pink-400 group-hover:scale-110 transition-transform" />
                  <span className="font-bold">INSTAGRAM</span>
                  <span className="text-reckless-muted">@reckless.egy</span>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/201041284366?text=Hi%20RECKLESS,%20I%20have%20an%20inquiry%20about%20the%20brand%20and%20products."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-4 py-3 bg-black/60 border border-white/20 hover:border-[#25D366] text-white transition-all text-xs font-mono group"
                >
                  <WhatsAppIcon variant="branded" className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-[#25D366]">WHATSAPP</span>
                  <span className="text-reckless-muted">+20 104 128 4366</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 border border-white/10 p-6 bg-black/40 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-reckless-acid">
                <Clock className="w-4 h-4" />
                <span className="uppercase">DISPATCH & SUPPORT HOURS</span>
              </div>
              <div className="space-y-2 font-mono text-xs text-reckless-muted">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Saturday – Thursday:</span>
                  <span className="text-white">10:00 AM – 11:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Friday Dispatch:</span>
                  <span className="text-white">2:00 PM – 10:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Support Email:</span>
                  <a href="mailto:reckless.fashion01@gmail.com" className="text-reckless-acid hover:underline">
                    reckless.fashion01@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="border border-white/15 bg-gradient-to-r from-reckless-dark via-reckless-charcoal to-reckless-dark p-12 sm:p-20 space-y-6">
          <span className="font-mono text-xs text-reckless-acid uppercase tracking-widest block">
            READY TO JOIN THE UNDERGROUND?
          </span>

          <h2 className="font-bebas text-5xl sm:text-7xl uppercase text-white font-black tracking-wider leading-none">
            CLAIM YOUR RECKLESS PIECE TODAY
          </h2>

          <p className="max-w-xl mx-auto font-mono text-xs sm:text-sm text-reckless-muted uppercase tracking-wider leading-relaxed">
            Limited stock per drop. Nationwide Cash on Delivery across Egypt. Easy 14-day exchange guarantee.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('shop')}
              className="w-full sm:w-auto streetwear-btn-primary py-4 px-10 text-xs flex items-center justify-center gap-3 group"
            >
              <span>EXPLORE ALL PRODUCTS</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('shop', { filter: 'new' })}
              className="w-full sm:w-auto streetwear-btn-outline py-4 px-8 text-xs flex items-center justify-center gap-2"
            >
              <span>VIEW NEW ARRIVALS</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
