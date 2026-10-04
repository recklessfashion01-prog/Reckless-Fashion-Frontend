import React, { useState } from 'react';
import { ArrowRight, Instagram, Music2, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface FooterProps {
  onNavigate: (page: string, params?: any) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      showToast('Welcome to RECKLESS Club', 'Use code RECKLESS10 for 10% off your order!', 'success');
      setEmail('');
    }
  };

  return (
    <footer className="bg-reckless-dark text-reckless-offwhite border-t border-white/10 relative overflow-hidden">
      {/* Top Value Propositions */}
      <div className="border-b border-white/10 py-8 bg-black/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-4 p-4 border border-white/5 bg-reckless-charcoal/30">
              <Truck className="w-6 h-6 text-reckless-acid shrink-0" />
              <div>
                <h4 className="font-display font-bold text-sm tracking-wider text-white">NATIONWIDE COD</h4>
                <p className="text-xs text-reckless-muted font-mono">Inspect & pay cash at your doorstep</p>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-4 p-4 border border-white/5 bg-reckless-charcoal/30">
              <ShieldCheck className="w-6 h-6 text-reckless-acid shrink-0" />
              <div>
                <h4 className="font-display font-bold text-sm tracking-wider text-white">450 GSM HEAVYWEIGHT</h4>
                <p className="text-xs text-reckless-muted font-mono">Custom milled organic heavyweight cotton</p>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-4 p-4 border border-white/5 bg-reckless-charcoal/30">
              <RotateCcw className="w-6 h-6 text-reckless-acid shrink-0" />
              <div>
                <h4 className="font-display font-bold text-sm tracking-wider text-white">EASY 14-DAY EXCHANGES</h4>
                <p className="text-xs text-reckless-muted font-mono">Hassle-free size swaps & courier returns</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3.5">
              <img src="/reckless-symbol-white.png" alt="RECKLESS" className="h-12 w-12 object-contain filter drop-shadow-[0_0_12px_rgba(255,255,255,0.2)]" />
              <div>
                <span className="font-bebas text-3xl tracking-wider text-white font-black leading-none block">RECKLESS</span>
                <span className="font-mono text-[9px] tracking-[0.25em] text-reckless-muted block mt-1">LOUD. YOUNG. RECKLESS.</span>
              </div>
            </div>
            <p className="text-sm text-reckless-muted leading-relaxed font-body max-w-sm">
              We don't follow trends. We create our own. Hand-distressed, heavy-weight streetwear crafted for those who move against the grain.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 border border-white/20 flex items-center justify-center text-reckless-offwhite hover:border-white hover:text-white hover:bg-white/10 transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="w-10 h-10 border border-white/20 flex items-center justify-center text-reckless-offwhite hover:border-white hover:text-white hover:bg-white/10 transition-colors" aria-label="TikTok">
                <Music2 className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-sm tracking-widest text-white uppercase border-b border-white/10 pb-2">SHOP CATEGORIES</h4>
            <ul className="space-y-2.5 font-mono text-xs uppercase text-reckless-muted">
              <li><button onClick={() => onNavigate('shop', { category: 'Hoodies' })} className="hover:text-white transition-colors">Hoodies</button></li>
              <li><button onClick={() => onNavigate('shop', { category: 'T-Shirts' })} className="hover:text-white transition-colors">T-Shirts & Tops</button></li>
              <li><button onClick={() => onNavigate('shop', { category: 'Pants' })} className="hover:text-white transition-colors">Cargos & Denim</button></li>
              <li><button onClick={() => onNavigate('shop', { category: 'Jackets' })} className="hover:text-white transition-colors">Outerwear / Bombers</button></li>
              <li><button onClick={() => onNavigate('shop', { category: 'Accessories' })} className="hover:text-white transition-colors">Chains & Balaclavas</button></li>
              <li><button onClick={() => onNavigate('collections')} className="text-reckless-acid hover:underline">All Collections</button></li>
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-sm tracking-widest text-white uppercase border-b border-white/10 pb-2">CUSTOMER CARE</h4>
            <ul className="space-y-2.5 font-mono text-xs uppercase text-reckless-muted">
              <li><button onClick={() => onNavigate('order-tracking')} className="hover:text-white transition-colors">Track Your Order</button></li>
              <li><button onClick={() => onNavigate('customer-dashboard')} className="hover:text-white transition-colors">My Account</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">Size Guide & Fit</button></li>
              <li><button onClick={() => onNavigate('order-tracking')} className="hover:text-white transition-colors">Shipping & COD Info</button></li>
              <li><button onClick={() => onNavigate('wishlist')} className="hover:text-white transition-colors">Saved Wishlist</button></li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-sm tracking-widest text-white uppercase border-b border-white/10 pb-2">JOIN THE UNDERGROUND</h4>
            <p className="text-xs text-reckless-muted font-mono leading-relaxed">
              Get secret drop passcodes, private archive access, and 10% off your first Cash on Delivery order.
            </p>
            {subscribed ? (
              <div className="p-4 bg-white/5 border border-reckless-acid/40 text-reckless-acid font-mono text-xs">
                ✓ YOU ARE ON THE GUESTLIST. USE CODE <span className="font-bold underline">RECKLESS10</span> AT CHECKOUT.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ENTER YOUR EMAIL..."
                    className="w-full bg-reckless-black border border-white/20 px-3.5 py-3 text-xs uppercase font-mono text-white placeholder-white/40 focus:outline-none focus:border-white"
                  />
                  <button type="submit" className="streetwear-btn-primary px-5 text-xs shrink-0 flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-[10px] text-reckless-muted font-mono">No spam. Only drops and limited restocks.</p>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-reckless-muted">
          <div>
            © {new Date().getFullYear()} RECKLESS STREETWEAR. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6">
            <span>CASH ON DELIVERY (EGYPT)</span>
            <span className="text-white/20">|</span>
            <span>POWERED BY RECKLESS CORE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
