import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useInventory } from '../../context/InventoryContext';
import { useStore } from '../../context/StoreContext';
import { Star, CheckCircle2, ShieldCheck, Trash2, Eye, EyeOff } from 'lucide-react';

interface AdminReviewsPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AdminReviewsPage: React.FC<AdminReviewsPageProps> = ({ onNavigate }) => {
  const { products, saveProduct } = useInventory();
  const { showToast } = useStore();

  // Collect all reviews across all products
  const allReviews = products.flatMap((p) =>
    p.reviews.map((r) => ({
      ...r,
      productId: p.id,
      productName: p.name,
      productImage: p.images[0],
    }))
  );

  const handleToggleApprove = async (productId: string, reviewId: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const updatedReviews = product.reviews.map((r) =>
      r.id === reviewId ? { ...r, isApproved: !r.isApproved } : r
    );

    const updated = { ...product, reviews: updatedReviews };
    await saveProduct(updated);
    showToast('Review Moderated', 'Review visibility state updated.', 'info');
  };

  return (
    <AdminLayout
      currentPage="admin-reviews"
      onNavigate={onNavigate}
      title="CUSTOMER REVIEWS & MODERATION"
      subtitle={`TOTAL ${allReviews.length} VERIFIED BUYER RATINGS ACROSS CATALOG`}
    >
      <div className="space-y-6">
        <div className="bg-reckless-card border border-white/10 p-5 font-mono text-xs text-reckless-muted">
          Only customers who have received a completed Cash on Delivery order can submit reviews. All reviews automatically display the Verified Purchase badge.
        </div>

        <div className="space-y-4 font-mono text-xs">
          {allReviews.map((rev) => (
            <div
              key={rev.id}
              className={`p-6 bg-reckless-card border space-y-3 transition-all ${
                rev.isApproved ? 'border-white/10' : 'border-red-900/50 bg-red-950/20'
              }`}
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-12 bg-black border border-white/10 overflow-hidden shrink-0">
                    <img src={rev.productImage} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="font-display font-bold text-xs uppercase text-white block">
                      {rev.productName}
                    </span>
                    <span className="text-[10px] text-reckless-acid">ORDER #{rev.orderId}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-auto">
                  <div className="flex items-center gap-1 text-reckless-acid">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'opacity-20'}`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-reckless-muted">{rev.createdAt}</span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-white uppercase text-xs">{rev.title}</h4>
                <p className="text-reckless-offwhite leading-relaxed mt-1">{rev.comment}</p>
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-white/5 text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold">{rev.userName}</span>
                  <span className="stamp-badge border-reckless-acid/40 text-reckless-acid text-[9px] bg-black">
                    VERIFIED BUYER
                  </span>
                  {rev.fitFeedback && (
                    <span className="text-reckless-muted">Fit: {rev.fitFeedback}</span>
                  )}
                </div>

                <button
                  onClick={() => handleToggleApprove(rev.productId, rev.id)}
                  className={`px-3 py-1 uppercase text-[10px] font-bold border transition-colors ${
                    rev.isApproved
                      ? 'border-white/20 text-reckless-muted hover:border-white hover:text-white'
                      : 'border-green-500 text-green-400 bg-green-950/40'
                  }`}
                >
                  {rev.isApproved ? 'HIDE REVIEW' : 'APPROVE & PUBLISH'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};
