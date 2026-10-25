import React, { useState } from 'react';
import { ArrowRight, Instagram, Music2, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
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
              <div className="h-14 w-14 flex items-center justify-center shrink-0">
                <img src="/reckless-symbol-white.png" alt="RECKLESS" className="h-full w-full object-contain filter drop-shadow-[0_0_14px_rgba(255,255,255,0.25)]" />
              </div>
              <div>
                <span className="font-bebas text-3xl tracking-wider text-white font-black leading-none block">RECKLESS</span>
                <span className="font-mono text-[9px] tracking-[0.25em] text-reckless-muted block mt-1">LOUD. YOUNG. RECKLESS.</span>
              </div>
            </div>
            <p className="text-sm text-reckless-muted leading-relaxed font-body max-w-sm">
              We don't follow trends. We create our own. Hand-distressed, heavyweight streetwear crafted for those who move against the grain.
            </p>
            <div>
              <button
                onClick={() => onNavigate('about')}
                className="font-mono text-xs uppercase tracking-widest text-reckless-acid hover:underline flex items-center gap-1.5"
              >
                <span>DISCOVER OUR STORY /// ABOUT US</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Social & Contact Channels */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                {/* TikTok Page */}
                <a
                  href="https://www.tiktok.com/@reckless.egy?_r=1&_t=ZS-9A3SbDPZvPA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 border border-white/20 hover:border-reckless-acid bg-black/40 hover:bg-reckless-charcoal text-white transition-all text-xs font-mono group"
                  aria-label="RECKLESS TikTok"
                >
                  <Music2 className="w-4 h-4 text-reckless-acid group-hover:scale-110 transition-transform" />
                  <span className="font-bold">TIKTOK</span>
                  <span className="text-[10px] text-reckless-muted">@reckless.egy</span>
                </a>

                {/* Instagram Page */}
                <a
                  href="https://www.instagram.com/reckless.egy?stkn=aHdveHFoMXFlaDVq&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 border border-white/20 hover:border-pink-500 bg-black/40 hover:bg-reckless-charcoal text-white transition-all text-xs font-mono group"
                  aria-label="RECKLESS Instagram"
                >
                  <Instagram className="w-4 h-4 text-pink-400 group-hover:scale-110 transition-transform" />
                  <span className="font-bold">INSTAGRAM</span>
                  <span className="text-[10px] text-reckless-muted">@reckless.egy</span>
                </a>
              </div>

              {/* Direct Support Details */}
              <div className="pt-2 text-xs font-mono space-y-1.5 text-reckless-muted">
                <div className="flex items-center gap-2">
                  <span className="text-reckless-acid font-bold">EMAIL:</span>
                  <a href="mailto:reckless.fashion01@gmail.com" className="text-white hover:underline">
                    reckless.fashion01@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <WhatsAppIcon variant="branded" className="w-4 h-4 shrink-0" />
                  <span className="text-[#25D366] font-bold">WHATSAPP:</span>
                  <a
                    href="https://wa.me/201041284366?text=Hi%20RECKLESS,%20I%20have%20an%20inquiry%20regarding%20orders."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:underline"
                  >
                    +20 104 128 4366
                  </a>
                </div>
              </div>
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
              <li><button onClick={() => onNavigate('about')} className="text-reckless-acid hover:underline font-bold">About RECKLESS</button></li>
              <li><button onClick={() => onNavigate('order-tracking')} className="hover:text-white transition-colors">Track Your Order</button></li>
              <li><button onClick={() => onNavigate('customer-dashboard')} className="hover:text-white transition-colors">My Account</button></li>
              <li>
                <a
                  href="https://wa.me/201041284366?text=Hi%20RECKLESS,%20I%20need%20assistance."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white text-[#25D366] transition-colors flex items-center gap-1.5"
                >
                  <WhatsAppIcon variant="monochrome" className="w-3.5 h-3.5 fill-[#25D366]" />
                  <span>WhatsApp Support (+201041284366)</span>
                </a>
              </li>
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
