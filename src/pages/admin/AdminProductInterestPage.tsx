import React, { useEffect, useState, useMemo } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { productService } from '../../services/productService';
import { ProductInterestAnalytics } from '../../types/product';
import {
  Flame,
  Eye,
  TrendingUp,
  ShoppingBag,
  AlertTriangle,
  Users,
  Search,
  Filter,
  ArrowUpRight,
  Sparkles,
  Clock,
  CheckCircle2,
  Boxes,
  Percent,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Heart,
} from 'lucide-react';

interface AdminProductInterestPageProps {
  onNavigate: (page: string, params?: any) => void;
}

type TabType = 'interest' | 'bestsellers' | 'matrix';

export const AdminProductInterestPage: React.FC<AdminProductInterestPageProps> = ({ onNavigate }) => {
  const [analytics, setAnalytics] = useState<ProductInterestAnalytics[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('interest');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<'views' | 'unique' | 'sales' | 'revenue' | 'conversion'>('views');
  const [expandedProduct, setExpandedProduct] = useState<string | null>(null);

  const fetchAnalytics = async () => {
    setIsLoading(true);
    try {
      const data = await productService.getProductInterestAnalytics();
      setAnalytics(data || []);
    } catch (e) {
      console.error('Failed to load product interest analytics:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  // Storewide KPIs
  const totalViews = useMemo(() => analytics.reduce((s, p) => s + p.viewCount, 0), [analytics]);
  const totalUniqueVisitors = useMemo(
    () => analytics.reduce((s, p) => s + p.uniqueViewersCount, 0),
    [analytics]
  );
  const totalFavorites = useMemo(
    () => analytics.reduce((s, p) => s + (p.favoriteCount || 0), 0),
    [analytics]
  );
  const totalUnitsSold = useMemo(() => analytics.reduce((s, p) => s + p.unitsSold, 0), [analytics]);
  const totalRevenue = useMemo(() => analytics.reduce((s, p) => s + p.totalRevenue, 0), [analytics]);

  const topInterestProduct = useMemo(
    () => [...analytics].sort((a, b) => b.viewCount - a.viewCount)[0],
    [analytics]
  );
  const topRevenueProduct = useMemo(
    () => [...analytics].sort((a, b) => b.totalRevenue - a.totalRevenue)[0],
    [analytics]
  );
  const opportunityProducts = useMemo(
    () => analytics.filter((p) => p.viewCount >= 25 && p.unitsSold <= 2),
    [analytics]
  );
  const criticalRestockProducts = useMemo(
    () => analytics.filter((p) => p.unitsSold >= 10 && p.stock <= 8),
    [analytics]
  );

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return analytics
      .filter((p) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        const matchesName = p.productName.toLowerCase().includes(q);
        const matchesCategory = p.category.toLowerCase().includes(q);
        const matchesViewer = p.recentViewers.some(
          (v) => v.userName.toLowerCase().includes(q) || (v.userEmail && v.userEmail.toLowerCase().includes(q))
        );
        const matchesFavorited = p.recentFavoritedBy?.some(
          (f) => f.userName.toLowerCase().includes(q) || (f.userEmail && f.userEmail.toLowerCase().includes(q))
        );
        return matchesName || matchesCategory || matchesViewer || matchesFavorited;
      })
      .sort((a, b) => {
        if (sortField === 'views') return b.viewCount - a.viewCount;
        if (sortField === 'unique') return b.uniqueViewersCount - a.uniqueViewersCount;
        if (sortField === 'sales') return b.unitsSold - a.unitsSold;
        if (sortField === 'revenue') return b.totalRevenue - a.totalRevenue;
        if (sortField === 'conversion') return b.conversionRate - a.conversionRate;
        return 0;
      });
  }, [analytics, searchQuery, sortField]);

  // Max views for calculating relative interest bar
  const maxViews = useMemo(() => Math.max(...analytics.map((p) => p.viewCount), 1), [analytics]);
  const maxRevenue = useMemo(() => Math.max(...analytics.map((p) => p.totalRevenue), 1), [analytics]);

  return (
    <AdminLayout
      currentPage="admin-product-interest"
      onNavigate={onNavigate}
      title="CUSTOMER INTEREST & BEST SELLERS"
      subtitle="TRACK WHICH PRODUCTS CUSTOMERS SCROLL & ENTER (EVEN WITHOUT BUYING) VS. TOP PURCHASES"
      actions={
        <button
          onClick={fetchAnalytics}
          disabled={isLoading}
          className="px-3.5 py-1.5 bg-reckless-acid text-black font-mono font-bold text-xs uppercase flex items-center gap-1.5 hover:bg-white transition-all active:scale-95 disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>REFRESH INTELLIGENCE</span>
        </button>
      }
    >
      <div className="space-y-8 font-mono text-xs">
        {/* Top Intelligence KPI Matrix */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Card 1: Customer Browsing Interest */}
          <div className="bg-reckless-card border border-white/10 p-5 space-y-2 relative overflow-hidden">
            <div className="flex items-center justify-between text-reckless-muted">
              <span className="uppercase text-[11px] font-bold">TOTAL STORE BROWSING</span>
              <Eye className="w-4 h-4 text-reckless-acid" />
            </div>
            <div className="font-bebas text-3xl sm:text-4xl font-black text-white leading-none">
              {totalViews.toLocaleString()}{' '}
              <span className="text-sm font-mono text-reckless-acid font-bold">VIEWS</span>
            </div>
            <div className="text-[11px] text-reckless-muted flex items-center gap-1.5 pt-1 border-t border-white/5">
              <Users className="w-3 h-3 text-reckless-acid" />
              <span>{totalUniqueVisitors} unique customer sessions</span>
            </div>
          </div>

          {/* Card 2: Wishlist Favorites */}
          <div className="bg-reckless-card border border-rose-500/20 p-5 space-y-2">
            <div className="flex items-center justify-between text-reckless-muted">
              <span className="uppercase text-[11px] font-bold text-rose-400">WISHLIST SAVES</span>
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            </div>
            <div className="font-bebas text-3xl sm:text-4xl font-black text-rose-400 leading-none">
              {totalFavorites}{' '}
              <span className="text-sm font-mono text-white font-bold">SAVED</span>
            </div>
            <div className="text-[11px] text-reckless-muted pt-1 border-t border-white/5 truncate">
              Pieces customers added to bag wishlist
            </div>
          </div>

          {/* Card 3: Most Interested Piece */}
          <div className="bg-reckless-card border border-white/10 p-5 space-y-2">
            <div className="flex items-center justify-between text-reckless-muted">
              <span className="uppercase text-[11px] font-bold">#1 MOST INTERESTED PIECE</span>
              <Flame className="w-4 h-4 text-reckless-acid animate-pulse" />
            </div>
            <div className="text-white font-bold text-sm truncate uppercase font-display">
              {topInterestProduct ? topInterestProduct.productName : 'N/A'}
            </div>
            <div className="text-[11px] text-reckless-acid font-bold flex items-center gap-1.5 pt-1 border-t border-white/5">
              <span>{topInterestProduct?.viewCount || 0} visits</span>
              <span className="text-reckless-muted">•</span>
              <span className="text-reckless-muted">{topInterestProduct?.uniqueViewersCount || 0} unique shoppers</span>
            </div>
          </div>

          {/* Card 4: Top Revenue Best Seller */}
          <div className="bg-reckless-card border border-white/10 p-5 space-y-2">
            <div className="flex items-center justify-between text-reckless-muted">
              <span className="uppercase text-[11px] font-bold">#1 REVENUE BEST SELLER</span>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-white font-bold text-sm truncate uppercase font-display">
              {topRevenueProduct ? topRevenueProduct.productName : 'N/A'}
            </div>
            <div className="text-[11px] text-emerald-400 font-bold flex items-center gap-1.5 pt-1 border-t border-white/5">
              <span>{(topRevenueProduct?.totalRevenue || 0).toLocaleString()} EGP</span>
              <span className="text-reckless-muted">•</span>
              <span className="text-white">{topRevenueProduct?.unitsSold || 0} units bought</span>
            </div>
          </div>

          {/* Card 5: Opportunity Pipeline */}
          <div className="bg-reckless-card border border-white/10 p-5 space-y-2">
            <div className="flex items-center justify-between text-reckless-muted">
              <span className="uppercase text-[11px] font-bold">INTEREST OPPORTUNITIES</span>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </div>
            <div className="font-bebas text-3xl sm:text-4xl font-black text-amber-400 leading-none">
              {opportunityProducts.length}{' '}
              <span className="text-sm font-mono text-reckless-muted">PIECES</span>
            </div>
            <div className="text-[11px] text-reckless-muted pt-1 border-t border-white/5 truncate">
              High customer visits, pending purchases
            </div>
          </div>
        </div>

        {/* Actionable Strategic Notice */}
        <div className="bg-gradient-to-r from-reckless-dark via-reckless-card to-black border border-reckless-acid/30 p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-reckless-acid/10 border border-reckless-acid/30 text-reckless-acid shrink-0 mt-0.5">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2">
                Real-Time Customer Browsing Intelligence Active
              </h4>
              <p className="text-reckless-muted text-[11px] mt-1 max-w-2xl leading-relaxed">
                When customers log into accounts, scroll through the catalog, and enter individual pieces, their browsing engagement is recorded here — allowing you to see which pieces create high desire even before customers place an order.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {criticalRestockProducts.length > 0 && (
              <span className="px-3 py-1.5 bg-red-950/40 border border-red-500/40 text-red-400 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{criticalRestockProducts.length} Restock Alerts</span>
              </span>
            )}
            <span className="px-3 py-1.5 bg-reckless-dark border border-white/10 text-reckless-acid text-[10px] font-bold uppercase tracking-wider">
              {totalUnitsSold} Total Units Sold
            </span>
          </div>
        </div>

        {/* Tab Selection & Control Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-4">
          {/* Main Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => {
                setActiveTab('interest');
                setSortField('views');
              }}
              className={`px-4 py-2 uppercase font-bold tracking-wider transition-all border flex items-center gap-2 ${
                activeTab === 'interest'
                  ? 'bg-reckless-acid text-black border-reckless-acid font-black shadow-sm'
                  : 'bg-reckless-card text-reckless-muted border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>MOST INTERESTED PRODUCTS (BROWSING)</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('bestsellers');
                setSortField('revenue');
              }}
              className={`px-4 py-2 uppercase font-bold tracking-wider transition-all border flex items-center gap-2 ${
                activeTab === 'bestsellers'
                  ? 'bg-emerald-400 text-black border-emerald-400 font-black shadow-sm'
                  : 'bg-reckless-card text-emerald-400 border-emerald-500/30 hover:border-emerald-500/60'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>BEST SELLING & HIGH PRIORITY (PURCHASES)</span>
            </button>

            <button
              onClick={() => setActiveTab('matrix')}
              className={`px-4 py-2 uppercase font-bold tracking-wider transition-all border flex items-center gap-2 ${
                activeTab === 'matrix'
                  ? 'bg-white text-black border-white font-black shadow-sm'
                  : 'bg-reckless-card text-reckless-muted border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>INTEREST VS. SALES MATRIX</span>
            </button>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-reckless-muted" />
              <input
                type="text"
                placeholder="Search products or viewers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black border border-white/10 pl-9 pr-3 py-2 text-white placeholder-reckless-muted focus:border-reckless-acid outline-none text-xs"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-reckless-muted" />
              <select
                value={sortField}
                onChange={(e) => setSortField(e.target.value as any)}
                className="bg-black border border-white/10 px-3 py-2 text-white outline-none focus:border-reckless-acid cursor-pointer text-xs uppercase"
              >
                <option value="views">SORT BY TOTAL VIEWS</option>
                <option value="unique">SORT BY UNIQUE VISITORS</option>
                <option value="sales">SORT BY UNITS SOLD</option>
                <option value="revenue">SORT BY REVENUE (EGP)</option>
                <option value="conversion">SORT BY CONVERSION RATE</option>
              </select>
            </div>
          </div>
        </div>

        {/* TAB 1: CUSTOMER BROWSING & MOST INTERESTED */}
        {activeTab === 'interest' && (
          <div className="space-y-4">
            <div className="bg-reckless-card border border-white/10 p-4 text-[11px] text-reckless-muted flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                Showing products ranked by customer browsing engagement. Expand any product to inspect which registered customers entered the piece.
              </span>
              <span className="text-white font-bold">{filteredProducts.length} Products Monitored</span>
            </div>

            <div className="space-y-3">
              {filteredProducts.map((p, rank) => {
                const isExpanded = expandedProduct === p.productId;
                const viewPercentage = Math.round((p.viewCount / maxViews) * 100);
                const hasHighInterestLowSales = p.viewCount >= 25 && p.unitsSold <= 2;

                return (
                  <div
                    key={p.productId}
                    className={`bg-reckless-card border transition-all ${
                      hasHighInterestLowSales
                        ? 'border-amber-500/40 bg-amber-950/10'
                        : 'border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      {/* Left: Product Info & Image */}
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="font-bebas text-2xl text-reckless-muted w-6 text-center">
                          #{rank + 1}
                        </span>

                        <div className="w-14 h-16 bg-black border border-white/10 overflow-hidden shrink-0">
                          {p.image ? (
                            <img src={p.image} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-reckless-muted text-[10px]">
                              N/A
                            </div>
                          )}
                        </div>

                        <div className="min-w-0">
                          <button
                            onClick={() => onNavigate('product-detail', { slug: p.slug })}
                            className="font-display font-bold text-sm uppercase text-white hover:text-reckless-acid transition-colors block text-left truncate"
                          >
                            {p.productName}
                          </button>
                          <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-reckless-muted">
                            <span className="text-reckless-acid font-bold">{p.price} EGP</span>
                            <span>•</span>
                            <span>{p.category}</span>
                            <span>•</span>
                            <span className={p.stock <= 6 ? 'text-red-400 font-bold' : 'text-reckless-muted'}>
                              {p.stock} in warehouse stock
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Middle: Engagement Metrics & Progress Bar */}
                      <div className="flex-1 lg:max-w-md space-y-1.5">
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="text-white font-bold flex items-center gap-1.5">
                            <Eye className="w-3.5 h-3.5 text-reckless-acid" />
                            {p.viewCount} Total Views
                          </span>
                          <span className="text-reckless-muted">
                            {p.uniqueViewersCount} Unique Customers
                          </span>
                        </div>

                        {/* Relative View Bar */}
                        <div className="w-full bg-black border border-white/10 h-2 p-0.5 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-reckless-acid/80 to-reckless-acid transition-all duration-500"
                            style={{ width: `${Math.max(viewPercentage, 6)}%` }}
                          />
                        </div>

                        <div className="flex justify-between items-center text-[10px] text-reckless-muted">
                          <span>Last viewed: {p.lastViewedAt || 'Recently'}</span>
                          <span className="text-white font-bold">
                            {p.conversionRate}% Conversion ({p.unitsSold} sold)
                          </span>
                        </div>
                      </div>

                      {/* Right: Status Badge & Expand Action */}
                      <div className="flex items-center gap-3 self-end lg:self-auto shrink-0">
                        {p.favoriteCount > 0 && (
                          <span className="px-2.5 py-1 bg-rose-950/40 border border-rose-500/40 text-rose-400 font-bold text-[10px] uppercase flex items-center gap-1.5 shadow-sm">
                            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                            <span>{p.favoriteCount} SAVED TO FAV</span>
                          </span>
                        )}

                        {hasHighInterestLowSales && (
                          <span className="px-2.5 py-1 bg-amber-500/15 border border-amber-500/40 text-amber-400 font-bold text-[10px] uppercase tracking-wider animate-pulse flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            <span>HIGH INTEREST OPPORTUNITY</span>
                          </span>
                        )}

                        <button
                          onClick={() => setExpandedProduct(isExpanded ? null : p.productId)}
                          className="px-3 py-1.5 border border-white/20 hover:border-white text-white text-[11px] font-bold uppercase transition-colors flex items-center gap-1.5"
                        >
                          <span>{p.recentViewers.length} VIEWERS</span>
                          {p.favoriteCount > 0 && (
                            <span className="text-rose-400 font-bold">/ {p.favoriteCount} FAV</span>
                          )}
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>

                    {/* Expandable Panel: Customer Viewers List, Favorites & Advice */}
                    {isExpanded && (
                      <div className="border-t border-white/10 p-5 bg-black/60 space-y-6">
                        {hasHighInterestLowSales && (
                          <div className="p-3.5 bg-amber-950/30 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-2.5">
                            <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold uppercase tracking-wider block">
                                Recommended Action For {p.productName}:
                              </span>
                              <p className="text-[11px] text-amber-200/90 mt-0.5">
                                Customers have entered this piece {p.viewCount} times, showing very high curiosity. Consider featuring it in a promotional Instagram story, offering a limited promo code, or verifying all popular size variants are in stock!
                              </p>
                            </div>
                          </div>
                        )}

                        {/* 1. Explored Section (Deduplicated) */}
                        <div>
                          <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/5">
                            <span className="font-bold text-xs uppercase text-white flex items-center gap-1.5">
                              <Users className="w-3.5 h-3.5 text-reckless-acid" />
                              RECENT CUSTOMERS WHO EXPLORED THIS PIECE
                            </span>
                            <span className="text-[10px] text-reckless-muted">
                              Total {p.uniqueViewersCount} unique recorded visits
                            </span>
                          </div>

                          {p.recentViewers.length === 0 ? (
                            <div className="p-5 bg-black/40 border border-white/5 text-center text-reckless-muted text-xs space-y-1">
                              <p className="text-white font-bold uppercase tracking-wider">No customer views recorded yet</p>
                              <p className="text-[11px] text-reckless-muted">
                                Real customer visits will automatically record and appear here in real-time as users scroll the storefront and enter this product.
                              </p>
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                              {p.recentViewers.map((viewer, vIdx) => (
                                <div
                                  key={vIdx}
                                  className="p-3 bg-reckless-card border border-white/10 flex items-center gap-3"
                                >
                                  <div className="w-7 h-7 bg-reckless-dark border border-white/20 text-reckless-acid font-bold text-xs flex items-center justify-center shrink-0">
                                    {viewer.userName.charAt(0).toUpperCase()}
                                  </div>
                                  <div className="min-w-0">
                                    <span className="text-white font-bold text-xs block truncate">
                                      {viewer.userName}
                                    </span>
                                    <span className="text-reckless-muted text-[10px] block truncate">
                                      {viewer.userEmail || 'Customer Account'}
                                    </span>
                                    <span className="text-[9px] text-reckless-acid block mt-0.5">
                                      {viewer.viewedAt}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* 2. Favorited Section */}
                        <div className="pt-2 border-t border-white/5">
                          <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/5">
                            <span className="font-bold text-xs uppercase text-white flex items-center gap-1.5">
                              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                              CUSTOMERS WHO ADDED THIS PIECE TO FAVORITES
                            </span>
                            <span className="text-[10px] text-rose-400 font-bold">
                              {p.favoriteCount || 0} TOTAL SAVES
                            </span>
                          </div>

                          {!p.recentFavoritedBy || p.recentFavoritedBy.length === 0 ? (
                            <div className="p-4 bg-black/40 border border-white/5 text-center text-reckless-muted text-xs space-y-1">
                              <p className="text-white font-bold uppercase tracking-wider">No customer favorites recorded yet</p>
                              <p className="text-[11px] text-reckless-muted">
                                When customers tap the heart / wishlist icon on this piece in the storefront, their name, email, and timestamp will appear here in real time.
                              </p>
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                              {p.recentFavoritedBy.map((fav, fIdx) => (
                                <div
                                  key={fIdx}
                                  className="p-3 bg-reckless-card border border-rose-500/25 flex items-center gap-3"
                                >
                                  <div className="w-7 h-7 bg-rose-950/40 border border-rose-500/40 text-rose-400 font-bold text-xs flex items-center justify-center shrink-0">
                                    <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                                  </div>
                                  <div className="min-w-0">
                                    <span className="text-white font-bold text-xs block truncate">
                                      {fav.userName}
                                    </span>
                                    <span className="text-reckless-muted text-[10px] block truncate">
                                      {fav.userEmail || 'Customer Account'}
                                    </span>
                                    <span className="text-[9px] text-rose-400 block mt-0.5">
                                      Saved: {fav.favoritedAt}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: BEST SELLING & HIGH PRIORITY (PURCHASES) */}
        {activeTab === 'bestsellers' && (
          <div className="space-y-4">
            <div className="bg-reckless-card border border-white/10 p-4 text-[11px] text-reckless-muted flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                Ranked by real purchase revenue and units sold. Prioritizes warehouse restocks for fast-selling items with low stock inventory.
              </span>
              <span className="text-white font-bold">{totalUnitsSold} Units Sold Total</span>
            </div>

            <div className="space-y-3">
              {filteredProducts.map((p, rank) => {
                const revenuePercentage = maxRevenue > 0 ? Math.round((p.totalRevenue / maxRevenue) * 100) : 0;
                const isCriticalRestock = p.unitsSold >= 10 && p.stock <= 8;
                const isTopPerformer = p.totalRevenue >= 15000 || p.unitsSold >= 20;

                return (
                  <div
                    key={p.productId}
                    className={`bg-reckless-card border transition-all ${
                      isCriticalRestock
                        ? 'border-red-500/50 bg-red-950/15'
                        : isTopPerformer
                        ? 'border-emerald-500/40 bg-emerald-950/10'
                        : 'border-white/10'
                    }`}
                  >
                    <div className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      {/* Left: Product Info */}
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="font-bebas text-2xl text-reckless-muted w-6 text-center">
                          #{rank + 1}
                        </span>

                        <div className="w-14 h-16 bg-black border border-white/10 overflow-hidden shrink-0">
                          {p.image ? (
                            <img src={p.image} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-reckless-muted text-[10px]">
                              N/A
                            </div>
                          )}
                        </div>

                        <div className="min-w-0">
                          <button
                            onClick={() => onNavigate('product-detail', { slug: p.slug })}
                            className="font-display font-bold text-sm uppercase text-white hover:text-reckless-acid transition-colors block text-left truncate"
                          >
                            {p.productName}
                          </button>
                          <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-reckless-muted">
                            <span className="text-white font-bold">{p.price} EGP / piece</span>
                            <span>•</span>
                            <span>{p.category}</span>
                            <span>•</span>
                            <span className={p.stock <= 6 ? 'text-red-400 font-bold' : 'text-reckless-muted'}>
                              {p.stock} units left
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Middle: Revenue & Purchase Metrics */}
                      <div className="flex-1 lg:max-w-md space-y-1.5">
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="text-emerald-400 font-bold flex items-center gap-1.5 text-sm">
                            <TrendingUp className="w-4 h-4" />
                            {p.totalRevenue.toLocaleString()} EGP REVENUE
                          </span>
                          <span className="text-white font-bold">{p.unitsSold} Units Sold</span>
                        </div>

                        {/* Revenue Bar */}
                        <div className="w-full bg-black border border-white/10 h-2 p-0.5 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-500/80 to-emerald-400 transition-all duration-500"
                            style={{ width: `${Math.max(revenuePercentage, 6)}%` }}
                          />
                        </div>

                        <div className="flex justify-between items-center text-[10px] text-reckless-muted">
                          <span>{p.viewCount} Shoppers Viewed</span>
                          <span className="text-reckless-acid font-bold">
                            {p.conversionRate}% Conversion Rate
                          </span>
                        </div>
                      </div>

                      {/* Right: Priority Badges & Quick Action */}
                      <div className="flex items-center gap-3 self-end lg:self-auto shrink-0">
                        {isCriticalRestock ? (
                          <span className="px-3 py-1.5 bg-red-950/40 border border-red-500 text-red-400 font-black text-[10px] uppercase tracking-wider animate-pulse flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span>CRITICAL RESTOCK PRIORITY</span>
                          </span>
                        ) : isTopPerformer ? (
                          <span className="px-3 py-1.5 bg-emerald-500/15 border border-emerald-500 text-emerald-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1.5">
                            <Flame className="w-3.5 h-3.5" />
                            <span>TOP REVENUE PERFORMER</span>
                          </span>
                        ) : (
                          <span className="px-3 py-1.5 bg-reckless-dark border border-white/10 text-reckless-muted text-[10px] font-bold uppercase tracking-wider">
                            STEADY PACE
                          </span>
                        )}

                        <button
                          onClick={() => onNavigate('admin-inventory')}
                          className="px-3 py-1.5 bg-white hover:bg-reckless-acid text-black font-bold text-[10px] uppercase tracking-wider transition-colors flex items-center gap-1"
                        >
                          <span>RESTOCK SKU</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: INTEREST VS SALES MATRIX */}
        {activeTab === 'matrix' && (
          <div className="space-y-6">
            <div className="bg-reckless-card border border-white/10 p-5 space-y-2">
              <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider flex items-center gap-2">
                <Percent className="w-4 h-4 text-reckless-acid" />
                CUSTOMER CONVERSION MATRIX (VIEWS VS. REAL ORDERS)
              </h3>
              <p className="text-reckless-muted text-xs leading-relaxed">
                Compare customer curiosity (page views and exploration) against actual checkout completion. This highlights where customer demand is highest and which pieces need marketing support or price adjustments.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Quadrant 1: High Interest & High Sales (Blockbusters) */}
              <div className="bg-reckless-card border border-emerald-500/30 p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full" />
                    <span className="font-bold uppercase text-white text-xs">
                      BLOCKBUSTERS (HIGH INTEREST & HIGH SALES)
                    </span>
                  </div>
                  <span className="text-emerald-400 font-bold text-xs">MAX PROFITABILITY</span>
                </div>
                <div className="space-y-2.5">
                  {analytics
                    .filter((p) => p.viewCount >= 50 && p.unitsSold >= 5)
                    .map((p) => (
                      <div
                        key={p.productId}
                        className="p-3 bg-black/60 border border-white/5 flex items-center justify-between"
                      >
                        <div>
                          <span className="text-white font-bold block text-xs">{p.productName}</span>
                          <span className="text-[10px] text-reckless-muted">
                            {p.viewCount} views • {p.unitsSold} units bought
                          </span>
                        </div>
                        <span className="text-emerald-400 font-bold text-xs">{p.conversionRate}% conv</span>
                      </div>
                    ))}
                  {analytics.filter((p) => p.viewCount >= 50 && p.unitsSold >= 5).length === 0 && (
                    <p className="text-reckless-muted text-[11px] italic">No pieces currently in this quadrant.</p>
                  )}
                </div>
              </div>

              {/* Quadrant 2: High Interest & Low Sales (The Opportunity Zone!) */}
              <div className="bg-reckless-card border border-amber-500/40 p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-amber-400 rounded-full animate-pulse" />
                    <span className="font-bold uppercase text-amber-300 text-xs">
                      UNREALIZED DEMAND (HIGH INTEREST, LOW SALES)
                    </span>
                  </div>
                  <span className="text-amber-400 font-bold text-xs">OPPORTUNITY</span>
                </div>
                <div className="space-y-2.5">
                  {analytics
                    .filter((p) => p.viewCount >= 30 && p.unitsSold < 5)
                    .map((p) => (
                      <div
                        key={p.productId}
                        className="p-3 bg-black/60 border border-amber-500/20 flex items-center justify-between"
                      >
                        <div>
                          <span className="text-white font-bold block text-xs">{p.productName}</span>
                          <span className="text-[10px] text-amber-300/80">
                            {p.viewCount} customer visits • only {p.unitsSold} bought
                          </span>
                        </div>
                        <button
                          onClick={() => onNavigate('admin-coupons')}
                          className="px-2 py-1 bg-amber-400 text-black font-black text-[9px] uppercase hover:bg-white"
                        >
                          MAKE COUPON
                        </button>
                      </div>
                    ))}
                  {analytics.filter((p) => p.viewCount >= 30 && p.unitsSold < 5).length === 0 && (
                    <p className="text-reckless-muted text-[11px] italic">No uncaptured demand detected.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
