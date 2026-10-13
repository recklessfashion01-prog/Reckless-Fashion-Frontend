import React, { useState, useMemo } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useInventory } from '../../context/InventoryContext';
import { useStore } from '../../context/StoreContext';
import { productService } from '../../services/productService';
import {
  Star,
  CheckCircle2,
  Trash2,
  Eye,
  EyeOff,
  Search,
  Filter,
  AlertCircle,
  Clock,
  Sparkles,
} from 'lucide-react';

interface AdminReviewsPageProps {
  onNavigate: (page: string, params?: any) => void;
}

type TabType = 'all' | 'pending' | 'approved';

export const AdminReviewsPage: React.FC<AdminReviewsPageProps> = ({ onNavigate }) => {
  const { products, refreshProducts } = useInventory();
  const { showToast } = useStore();

  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [ratingFilter, setRatingFilter] = useState<number | 'all'>('all');
  const [isProcessing, setIsProcessing] = useState<string | null>(null);

  // Collect and normalize all reviews across all products
  const allReviews = useMemo(() => {
    return products
      .flatMap((p) =>
        (p.reviews || []).map((r) => ({
          ...r,
          productId: p.id,
          productName: p.name,
          productSlug: p.slug,
          productImage: p.images?.[0] || '',
        }))
      )
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [products]);

  // Counts
  const pendingCount = allReviews.filter((r) => !r.isApproved).length;
  const approvedCount = allReviews.filter((r) => r.isApproved).length;

  // Filtered reviews
  const filteredReviews = useMemo(() => {
    return allReviews.filter((rev) => {
      // Tab filter
      if (activeTab === 'pending' && rev.isApproved) return false;
      if (activeTab === 'approved' && !rev.isApproved) return false;

      // Rating filter
      if (ratingFilter !== 'all' && rev.rating !== ratingFilter) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = rev.userName?.toLowerCase().includes(q);
        const matchesTitle = rev.title?.toLowerCase().includes(q);
        const matchesComment = rev.comment?.toLowerCase().includes(q);
        const matchesProduct = rev.productName?.toLowerCase().includes(q);
        const matchesOrder = rev.orderId?.toLowerCase().includes(q);
        if (!matchesName && !matchesTitle && !matchesComment && !matchesProduct && !matchesOrder) {
          return false;
        }
      }

      return true;
    });
  }, [allReviews, activeTab, ratingFilter, searchQuery]);

  const handleToggleApprove = async (reviewId: string) => {
    setIsProcessing(reviewId);
    try {
      const res = await productService.toggleReviewApproval(reviewId);
      await refreshProducts();
      showToast(
        res.isApproved ? 'Review Approved' : 'Review Hidden',
        res.isApproved
          ? 'This review is now visible to customers in the store.'
          : 'This review is now hidden from customer view.',
        'info'
      );
    } catch (err: any) {
      showToast('Error', err?.message || 'Failed to update review visibility', 'error');
    } finally {
      setIsProcessing(null);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this review? This action cannot be undone.')) {
      return;
    }

    setIsProcessing(reviewId);
    try {
      await productService.deleteReview(reviewId);
      await refreshProducts();
      showToast('Review Deleted', 'The review has been permanently removed.', 'info');
    } catch (err: any) {
      showToast('Error', err?.message || 'Failed to delete review', 'error');
    } finally {
      setIsProcessing(null);
    }
  };

  return (
    <AdminLayout
      currentPage="admin-reviews"
      onNavigate={onNavigate}
      title="CUSTOMER REVIEWS & MODERATION"
      subtitle={`TOTAL ${allReviews.length} CUSTOMER REVIEWS (${pendingCount} PENDING MODERATION)`}
    >
      <div className="space-y-6">
        {/* Moderation Banner */}
        <div className="bg-reckless-card border border-white/10 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-reckless-acid/10 border border-reckless-acid/20 text-reckless-acid">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-white font-bold uppercase tracking-wider">
                Storefront Review Moderation Active
              </p>
              <p className="text-reckless-muted text-[11px] mt-0.5">
                New customer reviews submitted from product pages require admin approval before becoming visible to shoppers.
              </p>
            </div>
          </div>

          {pendingCount > 0 && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold text-xs uppercase tracking-wider shrink-0">
              <Clock className="w-3.5 h-3.5 animate-pulse" />
              <span>{pendingCount} Pending Approval</span>
            </div>
          )}
        </div>

        {/* Navigation Tabs & Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 font-mono text-xs">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 uppercase font-bold tracking-wider transition-all border ${
                activeTab === 'all'
                  ? 'bg-white text-black border-white'
                  : 'bg-reckless-card text-reckless-muted border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              ALL REVIEWS ({allReviews.length})
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`px-4 py-2 uppercase font-bold tracking-wider transition-all border flex items-center gap-2 ${
                activeTab === 'pending'
                  ? 'bg-amber-500 text-black border-amber-500'
                  : 'bg-reckless-card text-amber-400 border-amber-500/30 hover:border-amber-500/60'
              }`}
            >
              <span>PENDING APPROVAL</span>
              <span className={`px-1.5 py-0.5 text-[10px] rounded-none ${
                activeTab === 'pending' ? 'bg-black text-amber-400' : 'bg-amber-500/20 text-amber-300'
              }`}>
                {pendingCount}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('approved')}
              className={`px-4 py-2 uppercase font-bold tracking-wider transition-all border flex items-center gap-2 ${
                activeTab === 'approved'
                  ? 'bg-emerald-500 text-black border-emerald-500'
                  : 'bg-reckless-card text-emerald-400 border-emerald-500/30 hover:border-emerald-500/60'
              }`}
            >
              <span>VISIBLE IN STORE</span>
              <span className={`px-1.5 py-0.5 text-[10px] rounded-none ${
                activeTab === 'approved' ? 'bg-black text-emerald-400' : 'bg-emerald-500/20 text-emerald-300'
              }`}>
                {approvedCount}
              </span>
            </button>
          </div>

          {/* Search & Rating Filter */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64 font-mono text-xs">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-reckless-muted" />
              <input
                type="text"
                placeholder="Search reviews or products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black border border-white/10 pl-9 pr-3 py-2 text-white placeholder-reckless-muted focus:border-reckless-acid outline-none"
              />
            </div>

            <div className="flex items-center gap-1 font-mono text-xs">
              <Filter className="w-3.5 h-3.5 text-reckless-muted mr-1" />
              <select
                value={ratingFilter}
                onChange={(e) => setRatingFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                className="bg-black border border-white/10 px-3 py-2 text-white outline-none focus:border-reckless-acid cursor-pointer"
              >
                <option value="all">ALL RATINGS</option>
                <option value="5">5 STARS (★★★★★)</option>
                <option value="4">4 STARS (★★★★☆)</option>
                <option value="3">3 STARS (★★★☆☆)</option>
                <option value="2">2 STARS (★★☆☆☆)</option>
                <option value="1">1 STAR (★☆☆☆☆)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Reviews List */}
        {filteredReviews.length === 0 ? (
          <div className="p-12 bg-reckless-card border border-white/10 text-center font-mono text-xs text-reckless-muted space-y-2">
            <AlertCircle className="w-8 h-8 text-reckless-muted mx-auto opacity-50" />
            <p className="text-white font-bold uppercase tracking-wider">No reviews found</p>
            <p className="text-reckless-muted text-[11px]">
              {activeTab === 'pending'
                ? 'Great news! There are no customer reviews pending moderation.'
                : 'No reviews matched your active filters or search query.'}
            </p>
          </div>
        ) : (
          <div className="space-y-4 font-mono text-xs">
            {filteredReviews.map((rev) => {
              const isBusy = isProcessing === rev.id;

              return (
                <div
                  key={rev.id}
                  className={`p-6 bg-reckless-card border space-y-4 transition-all ${
                    rev.isApproved
                      ? 'border-white/10'
                      : 'border-amber-500/40 bg-amber-950/10'
                  }`}
                >
                  {/* Top Bar: Product & Visibility Status */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-14 bg-black border border-white/10 overflow-hidden shrink-0">
                        {rev.productImage ? (
                          <img src={rev.productImage} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-reckless-muted text-[9px]">
                            N/A
                          </div>
                        )}
                      </div>
                      <div>
                        <button
                          onClick={() => onNavigate('product-detail', { slug: rev.productSlug })}
                          className="font-display font-bold text-xs uppercase text-white hover:text-reckless-acid transition-colors block text-left"
                        >
                          {rev.productName}
                        </button>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] text-reckless-acid">
                            {rev.orderId ? `ORDER #${rev.orderId}` : 'STORE-VERIFIED'}
                          </span>
                          <span className="text-[10px] text-reckless-muted">•</span>
                          <span className="text-[10px] text-reckless-muted">{rev.createdAt}</span>
                        </div>
                      </div>
                    </div>

                    {/* Visibility Badge */}
                    <div className="flex items-center gap-3 self-start sm:self-auto">
                      {rev.isApproved ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                          <Eye className="w-3 h-3" />
                          <span>VISIBLE IN STORE</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-500/15 border border-amber-500/40 text-amber-400 text-[10px] font-bold uppercase tracking-wider animate-pulse">
                          <EyeOff className="w-3 h-3" />
                          <span>PENDING ADMIN APPROVAL</span>
                        </span>
                      )}

                      <div className="flex items-center gap-1 text-reckless-acid">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'opacity-20'}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Review Content */}
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-white uppercase text-xs">{rev.title}</h4>
                    <p className="text-reckless-offwhite leading-relaxed">{rev.comment}</p>
                  </div>

                  {/* Review Photos if any */}
                  {rev.images && rev.images.length > 0 && (
                    <div className="flex gap-2 pt-1 overflow-x-auto">
                      {rev.images.map((img, idx) => (
                        <div key={idx} className="w-16 h-16 border border-white/10 bg-black shrink-0 overflow-hidden">
                          <img src={img} alt="" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Bottom Bar: Customer Details & Moderation Action Buttons */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-3 border-t border-white/5 text-[11px]">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold">{rev.userName}</span>
                      {rev.verifiedPurchase && (
                        <span className="stamp-badge border-reckless-acid/40 text-reckless-acid text-[9px] bg-black">
                          VERIFIED BUYER
                        </span>
                      )}
                      {rev.fitFeedback && (
                        <span className="text-reckless-muted">Fit: <span className="text-white">{rev.fitFeedback}</span></span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                      {/* Toggle Visibility Button */}
                      <button
                        onClick={() => handleToggleApprove(rev.id)}
                        disabled={isBusy}
                        className={`px-3 py-1.5 uppercase text-[10px] font-bold border transition-all flex items-center gap-1.5 disabled:opacity-50 ${
                          rev.isApproved
                            ? 'border-white/20 text-reckless-muted hover:border-amber-500 hover:text-amber-400 hover:bg-amber-950/20'
                            : 'border-emerald-500 text-black bg-emerald-400 hover:bg-emerald-300 font-black tracking-wider shadow-sm'
                        }`}
                      >
                        {rev.isApproved ? (
                          <>
                            <EyeOff className="w-3 h-3" />
                            <span>HIDE FROM STORE</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-3 h-3" />
                            <span>APPROVE & MAKE VISIBLE</span>
                          </>
                        )}
                      </button>

                      {/* Delete Button */}
                      <button
                        onClick={() => handleDeleteReview(rev.id)}
                        disabled={isBusy}
                        className="px-2.5 py-1.5 border border-red-500/30 text-red-400 hover:bg-red-950/30 hover:border-red-500 text-[10px] uppercase font-bold transition-colors disabled:opacity-50"
                        title="Delete Review Permanently"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
