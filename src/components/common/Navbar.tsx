import React, { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Search, Menu, X, User as UserIcon, ShieldAlert, ChevronRight, PackageSearch, Instagram, Music2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
  onNavigate: (page: string, params?: any) => void;
  currentPage: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const { cart, wishlist, openCart } = useStore();
  const { user, isAdmin } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate('search', { query: searchQuery.trim() });
      setSearchOpen(false);
      setMobileMenuOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { name: 'NEW DROP', page: 'shop', params: { filter: 'new' } },
    { name: 'SHOP ALL', page: 'shop' },
    { name: 'HOODIES', page: 'shop', params: { category: 'Hoodies' } },
    { name: 'TEES', page: 'shop', params: { category: 'T-Shirts' } },
    { name: 'PANTS', page: 'shop', params: { category: 'Pants' } },
    { name: 'JACKETS', page: 'shop', params: { category: 'Jackets' } },
    { name: 'COLLECTIONS', page: 'collections' },
    { name: 'TRACK ORDER', page: 'order-tracking' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-reckless-black/95 backdrop-blur-md border-b border-white/10 shadow-2xl py-2.5'
            : 'bg-reckless-black border-b border-white/5 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Mobile Menu Trigger */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 text-reckless-offwhite hover:text-white focus:outline-none"
                aria-label="Open navigation menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>

            {/* Brand Logo */}
            <div className="flex items-center">
              <button
                onClick={() => onNavigate('home')}
                className="group flex items-center gap-2.5 sm:gap-3 focus:outline-none text-left py-0.5"
                aria-label="RECKLESS Home"
              >
                {/* Official Logo Symbol */}
                <div className="h-9 w-9 sm:h-11 sm:w-11 flex items-center justify-center shrink-0">
                  <img
                    src="/reckless-symbol-white.png"
                    alt="RECKLESS Symbol"
                    className="h-full w-full object-contain filter drop-shadow-[0_0_12px_rgba(255,255,255,0.2)] group-hover:scale-110 group-hover:drop-shadow-[0_0_16px_rgba(224,254,16,0.35)] transition-all duration-300"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="font-bebas text-2xl sm:text-3xl tracking-wider text-white font-black leading-none block group-hover:text-reckless-acid transition-colors duration-300">
                    RECKLESS
                  </span>
                  <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.25em] text-reckless-muted block mt-0.5">
                    LOUD. YOUNG. RECKLESS.
                  </span>
                </div>
              </button>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => onNavigate(link.page, link.params)}
                  className={`font-display text-sm tracking-widest uppercase transition-all duration-200 hover:text-white relative py-1 ${
                    currentPage === link.page ? 'text-white font-bold' : 'text-reckless-muted'
                  }`}
                >
                  {link.name}
                  {currentPage === link.page && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-reckless-offwhite animate-fade-in" />
                  )}
                </button>
              ))}
            </nav>

            {/* Right Action Icons */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              {/* Search Button */}
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-reckless-offwhite hover:text-white hover:bg-white/5 transition-colors rounded-none"
                aria-label="Search catalog"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist Button */}
              <button
                type="button"
                onClick={() => onNavigate('wishlist')}
                className="p-2 text-reckless-offwhite hover:text-white hover:bg-white/5 transition-colors relative"
                aria-label="Saved items"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-reckless-offwhite text-reckless-black font-mono text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart Button */}
              <button
                type="button"
                onClick={openCart}
                className="p-2 text-reckless-offwhite hover:text-white hover:bg-white/5 transition-colors relative"
                aria-label="Shopping bag"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-reckless-accent text-white font-mono text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-pulse-slow">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Account / Auth Button */}
              <button
                type="button"
                onClick={() => onNavigate(user ? 'customer-dashboard' : 'login')}
                className="hidden sm:flex items-center gap-1.5 p-2 text-reckless-offwhite hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Account"
              >
                <UserIcon className="w-5 h-5" />
                {user && (
                  <span className="font-mono text-xs max-w-[80px] truncate hidden md:inline">
                    {user.name.split(' ')[0]}
                  </span>
                )}
              </button>

              {/* Admin Portal shortcut if admin */}
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => onNavigate('admin-dashboard')}
                  className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1 bg-reckless-charcoal border border-reckless-acid/40 text-reckless-acid font-mono text-[11px] uppercase tracking-wider hover:bg-reckless-acid hover:text-black transition-colors"
                  title="Open Admin Workspace"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  ADMIN
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Expandable Search Drawer */}
        {searchOpen && (
          <div className="border-t border-white/10 bg-reckless-dark py-4 px-4 sm:px-8 animate-fade-in shadow-2xl">
            <form onSubmit={handleSearchSubmit} className="max-w-4xl mx-auto flex items-center gap-3">
              <Search className="w-5 h-5 text-reckless-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH TEES, HOODIES, CARGOS, CHAINS, DROP 01..."
                className="w-full bg-transparent text-lg font-display uppercase tracking-wider text-white placeholder-white/40 focus:outline-none"
                autoFocus
              />
              <button
                type="submit"
                className="streetwear-btn-primary py-2 px-4 text-xs shrink-0"
              >
                SEARCH
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-2 text-reckless-muted hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Menu */}
          <div className="relative ml-0 flex flex-col w-full max-w-xs bg-reckless-dark text-reckless-offwhite p-6 shadow-2xl border-r border-white/10 overflow-y-auto">
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <img src="/reckless-symbol-white.png" alt="RECKLESS" className="h-9 w-9 object-contain filter drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]" />
                <div>
                  <span className="font-bebas text-2xl tracking-wider text-white font-black leading-none block">RECKLESS</span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-reckless-muted block mt-0.5">LOUD. YOUNG. RECKLESS.</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-reckless-muted hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Mobile Search Form */}
            <form onSubmit={handleSearchSubmit} className="my-5">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="SEARCH CATALOG..."
                  className="w-full bg-reckless-black border border-white/20 px-3 py-2.5 text-xs uppercase font-mono text-white placeholder-white/40 focus:outline-none focus:border-white"
                />
                <button type="submit" className="absolute right-2 top-2.5 text-reckless-muted">
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* Nav links */}
            <div className="flex flex-col space-y-4 py-2">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => {
                    onNavigate(link.page, link.params);
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-between py-2 text-left font-display text-base tracking-widest uppercase hover:text-white hover:translate-x-1 transition-all border-b border-white/5 text-reckless-offwhite"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-white/30" />
                </button>
              ))}
            </div>

            {/* Account & Admin buttons */}
            <div className="mt-auto pt-6 border-t border-white/10 space-y-3">
              <button
                onClick={() => {
                  onNavigate(user ? 'customer-dashboard' : 'login');
                  setMobileMenuOpen(false);
                }}
                className="w-full streetwear-btn-outline py-2.5 text-xs flex items-center justify-center gap-2"
              >
                <UserIcon className="w-4 h-4" />
                {user ? 'MY ACCOUNT' : 'LOGIN / REGISTER'}
              </button>

              <button
                onClick={() => {
                  onNavigate('order-tracking');
                  setMobileMenuOpen(false);
                }}
                className="w-full streetwear-btn-outline py-2.5 text-xs flex items-center justify-center gap-2 text-reckless-acid border-reckless-acid/30"
              >
                <PackageSearch className="w-4 h-4" />
                TRACK ORDER
              </button>

              {isAdmin && (
                <button
                  onClick={() => {
                    onNavigate('admin-dashboard');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full streetwear-btn-primary py-2.5 text-xs bg-reckless-acid text-black flex items-center justify-center gap-2"
                >
                  <ShieldAlert className="w-4 h-4" />
                  ADMIN PANEL
                </button>
              )}

              {/* Social Channels in Drawer */}
              <div className="pt-2 flex items-center justify-center gap-3 border-t border-white/5">
                <a
                  href="https://www.tiktok.com/@reckless.egy?_r=1&_t=ZS-9A3SbDPZvPA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-white/10 text-xs font-mono text-reckless-muted hover:text-white hover:border-white transition-colors"
                >
                  <Music2 className="w-3.5 h-3.5 text-reckless-acid" />
                  <span>TIKTOK</span>
                </a>
                <a
                  href="https://www.instagram.com/reckless.egy?stkn=aHdveHFoMXFlaDVq&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-white/10 text-xs font-mono text-reckless-muted hover:text-white hover:border-pink-500 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-pink-400" />
                  <span>INSTAGRAM</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
