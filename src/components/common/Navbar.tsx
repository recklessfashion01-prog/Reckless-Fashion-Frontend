import React, { useState, useEffect, useRef } from 'react';
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  User as UserIcon,
  ShieldAlert,
  ChevronRight,
  ChevronDown,
  PackageSearch,
  Instagram,
  Music2,
  LogOut,
  LayoutDashboard,
  Package,
  MapPin,
  ShieldCheck,
  Sparkles,
  Flame,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import { useInventory } from '../../context/InventoryContext';

interface NavbarProps {
  onNavigate: (page: string, params?: any) => void;
  currentPage: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const { cart, wishlist, openCart, showToast } = useStore();
  const { user, isAdmin, isSuperAdmin, logout } = useAuth();
  const { categories } = useInventory();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [mobileShopExpanded, setMobileShopExpanded] = useState(false);
  const userDropdownRef = useRef<HTMLDivElement>(null);
  const shopDropdownRef = useRef<HTMLDivElement>(null);
  const shopTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
      if (shopDropdownRef.current && !shopDropdownRef.current.contains(event.target as Node)) {
        setShopDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleShopMouseEnter = () => {
    if (shopTimeoutRef.current) {
      clearTimeout(shopTimeoutRef.current);
      shopTimeoutRef.current = null;
    }
    setShopDropdownOpen(true);
  };

  const handleShopMouseLeave = () => {
    shopTimeoutRef.current = setTimeout(() => {
      setShopDropdownOpen(false);
    }, 200);
  };

  useEffect(() => {
    return () => {
      if (shopTimeoutRef.current) {
        clearTimeout(shopTimeoutRef.current);
      }
    };
  }, []);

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

  const activeCategories = categories.filter((c) => c.isActive);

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
                <div className="h-10 w-10 sm:h-12 sm:w-12 flex items-center justify-center shrink-0">
                  <img
                    src="/reckless-symbol-white.png"
                    alt="RECKLESS Logo"
                    className="h-full w-full object-contain filter drop-shadow-[0_0_14px_rgba(255,255,255,0.25)] group-hover:scale-105 group-hover:drop-shadow-[0_0_18px_rgba(216,255,0,0.4)] transition-all duration-300"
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
            <nav className="hidden lg:flex items-center space-x-8">
              {/* NEW DROP */}
              <button
                onClick={() => {
                  setShopDropdownOpen(false);
                  onNavigate('shop', { filter: 'new' });
                }}
                className={`group flex items-center gap-2 font-display text-sm tracking-widest uppercase transition-all duration-200 hover:text-white relative py-1 ${
                  currentPage === 'shop' ? 'text-white' : 'text-reckless-muted'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-reckless-acid animate-pulse-slow" />
                <span>NEW DROP</span>
                <span className="text-[9px] font-mono px-1.5 py-0.5 bg-reckless-acid text-black font-black leading-none">
                  HOT
                </span>
              </button>

              {/* SHOP WITH DROPDOWN */}
              <div
                ref={shopDropdownRef}
                className="relative"
                onMouseEnter={handleShopMouseEnter}
                onMouseLeave={handleShopMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setShopDropdownOpen((prev) => !prev)}
                  className={`flex items-center gap-1.5 font-display text-sm tracking-widest uppercase transition-all duration-200 hover:text-white relative py-1 ${
                    shopDropdownOpen || currentPage === 'shop'
                      ? 'text-white font-bold'
                      : 'text-reckless-muted'
                  }`}
                  aria-expanded={shopDropdownOpen}
                >
                  <span>SHOP</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      shopDropdownOpen ? 'rotate-180 text-reckless-acid' : 'text-reckless-muted'
                    }`}
                  />
                  {(currentPage === 'shop' || shopDropdownOpen) && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-reckless-acid animate-fade-in" />
                  )}
                </button>

                {/* Dropdown Panel */}
                {shopDropdownOpen && (
                  <div
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50 animate-fade-in"
                    style={{ width: '580px' }}
                  >
                    <div className="bg-reckless-dark/95 backdrop-blur-xl border border-white/20 border-t-2 border-t-reckless-acid shadow-[0_20px_50px_rgba(0,0,0,0.9)] p-5">
                      <div className="grid grid-cols-12 gap-5">
                        {/* Quick Explore Column (5 cols) */}
                        <div className="col-span-5 border-r border-white/10 pr-4 flex flex-col justify-between">
                          <div>
                            <div className="font-mono text-[10px] uppercase tracking-widest text-reckless-muted mb-3 flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 bg-reckless-acid inline-block" />
                              EXPLORE
                            </div>

                            <div className="space-y-1">
                              <button
                                onClick={() => {
                                  setShopDropdownOpen(false);
                                  onNavigate('shop');
                                }}
                                className="w-full flex items-center justify-between px-3 py-2 text-left font-display text-sm tracking-wider uppercase text-white hover:bg-white/10 hover:text-reckless-acid transition-all group"
                              >
                                <span className="font-bold">ALL PIECES</span>
                                <ArrowRight className="w-3.5 h-3.5 text-white/40 group-hover:text-reckless-acid group-hover:translate-x-1 transition-all" />
                              </button>

                              <button
                                onClick={() => {
                                  setShopDropdownOpen(false);
                                  onNavigate('shop', { filter: 'new' });
                                }}
                                className="w-full flex items-center justify-between px-3 py-2 text-left font-display text-sm tracking-wider uppercase text-reckless-offwhite hover:bg-white/10 hover:text-white transition-all group"
                              >
                                <span className="flex items-center gap-2">
                                  <Sparkles className="w-3.5 h-3.5 text-reckless-acid" />
                                  NEW ARRIVALS
                                </span>
                                <span className="text-[9px] font-mono px-1.5 py-0.5 bg-reckless-acid text-black font-black">
                                  NEW
                                </span>
                              </button>

                              <button
                                onClick={() => {
                                  setShopDropdownOpen(false);
                                  onNavigate('shop', { filter: 'sale' });
                                }}
                                className="w-full flex items-center justify-between px-3 py-2 text-left font-display text-sm tracking-wider uppercase text-reckless-offwhite hover:bg-white/10 hover:text-white transition-all group"
                              >
                                <span className="flex items-center gap-2">
                                  <Flame className="w-3.5 h-3.5 text-reckless-accent" />
                                  ON SALE
                                </span>
                                <span className="text-[9px] font-mono px-1.5 py-0.5 bg-reckless-accent/20 text-reckless-accent border border-reckless-accent/30 font-bold">
                                  SALE
                                </span>
                              </button>
                            </div>
                          </div>

                          {/* Underground Brand Statement */}
                          <div className="mt-4 pt-3 border-t border-white/10 bg-black/40 p-2.5">
                            <p className="font-mono text-[9px] text-reckless-muted tracking-widest uppercase">
                              RECKLESS ARCHIVE
                            </p>
                            <p className="font-bebas text-xs tracking-wider text-white mt-0.5">
                              PREMIUM HEAVYWEIGHT STREETWEAR
                            </p>
                          </div>
                        </div>

                        {/* Categories Column (7 cols) */}
                        <div className="col-span-7">
                          <div className="flex items-center justify-between mb-3">
                            <div className="font-mono text-[10px] uppercase tracking-widest text-reckless-muted flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 bg-white inline-block" />
                              CATEGORIES ({activeCategories.length})
                            </div>
                            <span className="font-mono text-[9px] text-reckless-muted">
                              FILTER BY TYPE
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-1.5 max-h-[260px] overflow-y-auto pr-1">
                            {activeCategories.map((cat) => (
                              <button
                                key={cat.id}
                                onClick={() => {
                                  setShopDropdownOpen(false);
                                  onNavigate('shop', { category: cat.name });
                                }}
                                className="flex items-center justify-between px-2.5 py-2 text-left font-display text-xs tracking-widest uppercase text-reckless-offwhite hover:text-white hover:bg-white/10 hover:border-l-2 hover:border-reckless-acid transition-all group"
                              >
                                <span className="truncate group-hover:text-reckless-acid transition-colors">
                                  {cat.name}
                                </span>
                                <ChevronRight className="w-3.5 h-3.5 text-white/20 group-hover:text-reckless-acid group-hover:translate-x-0.5 transition-all shrink-0 ml-1" />
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* COLLECTIONS */}
              <button
                onClick={() => {
                  setShopDropdownOpen(false);
                  onNavigate('collections');
                }}
                className={`font-display text-sm tracking-widest uppercase transition-all duration-200 hover:text-white relative py-1 ${
                  currentPage === 'collections' ? 'text-white font-bold' : 'text-reckless-muted'
                }`}
              >
                COLLECTIONS
                {currentPage === 'collections' && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-reckless-offwhite animate-fade-in" />
                )}
              </button>

              {/* ABOUT US */}
              <button
                onClick={() => {
                  setShopDropdownOpen(false);
                  onNavigate('about');
                }}
                className={`font-display text-sm tracking-widest uppercase transition-all duration-200 hover:text-white relative py-1 ${
                  currentPage === 'about' ? 'text-white font-bold' : 'text-reckless-muted'
                }`}
              >
                ABOUT US
                {currentPage === 'about' && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-reckless-acid animate-fade-in" />
                )}
              </button>

              {/* TRACK ORDER */}
              <button
                onClick={() => {
                  setShopDropdownOpen(false);
                  onNavigate('order-tracking');
                }}
                className={`font-display text-sm tracking-widest uppercase transition-all duration-200 hover:text-white relative py-1 ${
                  currentPage === 'order-tracking' ? 'text-white font-bold' : 'text-reckless-muted'
                }`}
              >
                TRACK ORDER
                {currentPage === 'order-tracking' && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-reckless-offwhite animate-fade-in" />
                )}
              </button>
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

              {/* Account Dropdown or Login Button */}
              {user ? (
                <div className="relative hidden sm:block" ref={userDropdownRef}>
                  <button
                    type="button"
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 px-2.5 py-1.5 border border-white/15 bg-reckless-card text-white hover:border-white hover:bg-white/5 transition-all text-xs font-mono"
                    aria-label="User Menu"
                  >
                    <div className="w-5 h-5 bg-reckless-acid text-black font-bold flex items-center justify-center text-[10px] rounded-none">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="max-w-[100px] truncate font-bold text-white">
                      {user.name.split(' ')[0]}
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 text-reckless-muted transition-transform ${userDropdownOpen ? 'rotate-180 text-white' : ''}`} />
                  </button>

                  {/* Dropdown Menu */}
                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-reckless-dark border border-white/20 shadow-2xl p-2 font-mono text-xs z-50 animate-fade-in divide-y divide-white/10">
                      {/* User Info Header */}
                      <div className="p-2.5 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white truncate max-w-[140px] text-xs">
                            {user.name}
                          </span>
                          <span className="stamp-badge border-reckless-acid/50 text-reckless-acid text-[9px] bg-black">
                            {user.role?.toUpperCase() || 'MEMBER'}
                          </span>
                        </div>
                        <p className="text-[10px] text-reckless-muted truncate">
                          {user.email}
                        </p>
                      </div>

                      {/* Navigation Links */}
                      <div className="py-1.5 space-y-0.5">
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onNavigate('customer-dashboard');
                          }}
                          className="w-full flex items-center gap-2.5 px-2.5 py-2 text-left text-reckless-offwhite hover:bg-white/10 hover:text-white transition-colors"
                        >
                          <LayoutDashboard className="w-3.5 h-3.5 text-reckless-acid" />
                          <span>DASHBOARD</span>
                        </button>

                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onNavigate('customer-orders');
                          }}
                          className="w-full flex items-center gap-2.5 px-2.5 py-2 text-left text-reckless-offwhite hover:bg-white/10 hover:text-white transition-colors"
                        >
                          <Package className="w-3.5 h-3.5 text-white" />
                          <span>MY ORDERS</span>
                        </button>

                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onNavigate('customer-addresses');
                          }}
                          className="w-full flex items-center gap-2.5 px-2.5 py-2 text-left text-reckless-offwhite hover:bg-white/10 hover:text-white transition-colors"
                        >
                          <MapPin className="w-3.5 h-3.5 text-reckless-muted" />
                          <span>SAVED ADDRESSES</span>
                        </button>

                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onNavigate('wishlist');
                          }}
                          className="w-full flex items-center gap-2.5 px-2.5 py-2 text-left text-reckless-offwhite hover:bg-white/10 hover:text-white transition-colors"
                        >
                          <Heart className="w-3.5 h-3.5 text-reckless-accent" />
                          <span>SAVED PIECES ({wishlistCount})</span>
                        </button>
                      </div>

                      {/* Admin Links if Staff */}
                      {isAdmin && (
                        <div className="py-1.5 space-y-0.5">
                          <button
                            onClick={() => {
                              setUserDropdownOpen(false);
                              onNavigate('admin-dashboard');
                            }}
                            className="w-full flex items-center gap-2.5 px-2.5 py-2 text-left text-reckless-acid hover:bg-reckless-acid hover:text-black font-bold transition-colors"
                          >
                            <ShieldAlert className="w-3.5 h-3.5" />
                            <span>ADMIN WORKSPACE</span>
                          </button>

                          {isSuperAdmin && (
                            <button
                              onClick={() => {
                                setUserDropdownOpen(false);
                                onNavigate('admin-super');
                              }}
                              className="w-full flex items-center gap-2.5 px-2.5 py-2 text-left text-amber-400 hover:bg-amber-400 hover:text-black font-bold transition-colors"
                            >
                              <ShieldCheck className="w-3.5 h-3.5" />
                              <span>SUPER ADMIN CONSOLE</span>
                            </button>
                          )}
                        </div>
                      )}

                      {/* Direct Logout Option */}
                      <div className="pt-1.5">
                        <button
                          onClick={async () => {
                            setUserDropdownOpen(false);
                            await logout();
                            showToast('Logged Out', 'You have been signed out successfully.', 'info');
                            onNavigate('home');
                          }}
                          className="w-full flex items-center gap-2.5 px-2.5 py-2 text-left text-red-400 hover:bg-red-950/50 hover:text-red-300 font-bold transition-colors"
                        >
                          <LogOut className="w-3.5 h-3.5 text-red-500" />
                          <span>LOGOUT ACCOUNT</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 border border-white/20 text-reckless-offwhite hover:border-white hover:text-white transition-colors text-xs font-mono"
                  aria-label="Account Login"
                >
                  <UserIcon className="w-4 h-4" />
                  <span>LOGIN</span>
                </button>
              )}

              {/* Admin Portal shortcut badge if admin */}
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
                <div className="h-11 w-11 flex items-center justify-center shrink-0">
                  <img src="/reckless-symbol-white.png" alt="RECKLESS" className="h-full w-full object-contain filter drop-shadow-[0_0_10px_rgba(255,255,255,0.25)]" />
                </div>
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

            {/* Mobile Nav links */}
            <div className="flex flex-col space-y-1 py-2">
              {/* NEW DROP */}
              <button
                onClick={() => {
                  onNavigate('shop', { filter: 'new' });
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-between py-3 text-left font-display text-base tracking-widest uppercase hover:text-white border-b border-white/5 text-reckless-offwhite"
              >
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-reckless-acid animate-pulse-slow" />
                  NEW DROP
                </span>
                <span className="text-[9px] font-mono px-1.5 py-0.5 bg-reckless-acid text-black font-black">
                  HOT
                </span>
              </button>

              {/* SHOP ACCORDION */}
              <div className="border-b border-white/5">
                <button
                  type="button"
                  onClick={() => setMobileShopExpanded(!mobileShopExpanded)}
                  className="w-full flex items-center justify-between py-3 text-left font-display text-base tracking-widest uppercase hover:text-white text-reckless-offwhite"
                >
                  <span>SHOP</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileShopExpanded ? 'rotate-180 text-reckless-acid' : 'text-white/40'
                    }`}
                  />
                </button>

                {mobileShopExpanded && (
                  <div className="pl-3 pb-3 space-y-1 border-l-2 border-reckless-acid/40 ml-2 animate-fade-in my-1">
                    <button
                      onClick={() => {
                        onNavigate('shop');
                        setMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between py-1.5 text-left font-mono text-xs tracking-wider text-reckless-acid hover:text-white"
                    >
                      <span>→ VIEW ALL PIECES</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    {activeCategories.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => {
                          onNavigate('shop', { category: c.name });
                          setMobileMenuOpen(false);
                        }}
                        className="w-full flex items-center justify-between py-1.5 text-left font-display text-sm tracking-widest uppercase text-reckless-muted hover:text-white transition-colors"
                      >
                        <span className="truncate">{c.name}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-white/20" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* COLLECTIONS */}
              <button
                onClick={() => {
                  onNavigate('collections');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-between py-3 text-left font-display text-base tracking-widest uppercase hover:text-white border-b border-white/5 text-reckless-offwhite"
              >
                <span>COLLECTIONS</span>
                <ChevronRight className="w-4 h-4 text-white/30" />
              </button>

              {/* ABOUT US */}
              <button
                onClick={() => {
                  onNavigate('about');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between py-3 text-left font-display text-base tracking-widest uppercase hover:text-white border-b border-white/5 ${
                  currentPage === 'about' ? 'text-reckless-acid font-bold' : 'text-reckless-offwhite'
                }`}
              >
                <span>ABOUT US</span>
                <ChevronRight className="w-4 h-4 text-white/30" />
              </button>

              {/* TRACK ORDER */}
              <button
                onClick={() => {
                  onNavigate('order-tracking');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-between py-3 text-left font-display text-base tracking-widest uppercase hover:text-white border-b border-white/5 text-reckless-offwhite"
              >
                <span>TRACK ORDER</span>
                <ChevronRight className="w-4 h-4 text-white/30" />
              </button>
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
                  className="w-full streetwear-btn-primary py-2.5 text-xs bg-reckless-acid text-black flex items-center justify-center gap-2 font-bold"
                >
                  <ShieldAlert className="w-4 h-4" />
                  ADMIN PANEL
                </button>
              )}

              {user && (
                <button
                  onClick={async () => {
                    setMobileMenuOpen(false);
                    await logout();
                    showToast('Logged Out', 'You have been signed out successfully.', 'info');
                    onNavigate('home');
                  }}
                  className="w-full py-2.5 text-xs flex items-center justify-center gap-2 bg-red-950/60 border border-red-500/40 text-red-300 font-bold uppercase hover:bg-red-900/80 transition-colors"
                >
                  <LogOut className="w-4 h-4 text-red-400" />
                  <span>LOGOUT</span>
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
