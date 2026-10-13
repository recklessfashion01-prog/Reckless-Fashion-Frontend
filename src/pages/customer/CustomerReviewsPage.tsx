import React, { useState } from 'react';
import { CustomerNav } from '../../components/customer/CustomerNav';
import { useInventory } from '../../context/InventoryContext';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { Star, MessageSquare, Plus, CheckCircle2 } from 'lucide-react';
import { ReviewFormModal } from '../../components/customer/ReviewFormModal';

interface CustomerReviewsPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const CustomerReviewsPage: React.FC<CustomerReviewsPageProps> = ({ onNavigate }) => {
  const { products, refreshProducts } = useInventory();
  const { orders } = useOrders();
  const { user } = useAuth();

  const [reviewModalState, setReviewModalState] = useState<{
    isOpen: boolean;
    productId: string;
    productName: string;
    orderId: string;
  }>({
    isOpen: false,
    productId: '',
    productName: '',
    orderId: '',
  });

  // Collect customer's delivered order items that can be reviewed
  const deliveredOrders = orders.filter(
    (o) =>
      o.orderStatus === 'Delivered' &&
      (o.userId === user?.id || (user?.phone && o.customerPhone === user.phone))
  );

  const eligibleItems = deliveredOrders.flatMap((order) =>
    order.items.map((item) => ({ ...item, orderId: order.id }))
  );

  // Collect all customer reviews from products
  const customerReviews = products.flatMap((p) =>
    (p.reviews || [])
      .filter((r) => r.userId === user?.id || (user?.name && r.userName === user?.name))
      .map((r) => ({ ...r, productName: p.name, productSlug: p.slug }))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-reckless-muted uppercase mb-1">
            <button onClick={() => onNavigate('home')} className="hover:text-white">HOME</button>
            <span>/</span>
            <button onClick={() => onNavigate('customer-dashboard')} className="hover:text-white">ACCOUNT</button>
            <span>/</span>
            <span className="text-white">REVIEWS</span>
          </div>
          <h1 className="font-bebas text-4xl sm:text-5xl uppercase text-white font-extrabold tracking-wider leading-none">
            COMMUNITY REVIEWS & FEEDBACK
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3">
          <CustomerNav currentPage="customer-reviews" onNavigate={onNavigate} />
        </div>

        <div className="lg:col-span-9 space-y-8">
          {/* Section 1: Delivered Items Pending Review */}
          {eligibleItems.length > 0 && (
            <div className="bg-reckless-dark border border-reckless-acid/40 p-6 space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-display font-bold text-sm uppercase text-reckless-acid tracking-wider flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" /> ITEMS DELIVERED — WRITE A REVIEW
                </span>
                <span className="text-reckless-muted text-[11px]">VERIFIED PURCHASES ONLY</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {eligibleItems.map((item) => (
                  <div
                    key={`${item.orderId}-${item.id}`}
                    className="p-4 bg-reckless-card border border-white/10 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-14 bg-black border border-white/10 shrink-0 overflow-hidden">
                        <img src={item.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-display font-bold text-xs uppercase text-white truncate">
                          {item.productName}
                        </h4>
                        <span className="text-[10px] text-reckless-muted block">
                          Size {item.size} • Order #{item.orderId}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        setReviewModalState({
                          isOpen: true,
                          productId: item.productId,
                          productName: item.productName,
                          orderId: item.orderId,
                        })
                      }
                      className="streetwear-btn-primary py-2 px-3 text-[11px] shrink-0"
                    >
                      REVIEW
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 2: Published Reviews */}
          <div className="space-y-4 font-mono text-xs">
            <h3 className="font-display font-bold text-base uppercase text-white tracking-wider">
              MY POSTED REVIEWS ({customerReviews.length})
            </h3>

            {customerReviews.length === 0 ? (
              <div className="p-12 border border-white/10 bg-reckless-card text-center text-reckless-muted">
                You haven't posted any reviews yet. Receive your delivered order to write a review.
              </div>
            ) : (
              <div className="space-y-4">
                {customerReviews.map((rev) => (
                  <div key={rev.id} className="p-6 bg-reckless-card border border-white/10 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span
                          onClick={() => onNavigate('product-detail', { slug: rev.productSlug })}
                          className="font-display font-bold text-sm uppercase text-white hover:text-reckless-acid cursor-pointer block mb-1"
                        >
                          {rev.productName}
                        </span>
                        <div className="flex items-center gap-1 text-reckless-acid">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'opacity-20'}`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1.5">
                        {rev.isApproved ? (
                          <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold uppercase tracking-wider">
                            ● PUBLISHED IN STORE
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 bg-amber-500/15 text-amber-400 border border-amber-500/30 text-[10px] font-bold uppercase tracking-wider animate-pulse">
                            ⏳ UNDER MODERATION
                          </span>
                        )}
                        <span className="text-[10px] text-reckless-muted">{rev.createdAt}</span>
                      </div>
                    </div>

                    <h4 className="font-bold text-white uppercase text-xs">{rev.title}</h4>
                    <p className="text-reckless-offwhite leading-relaxed">{rev.comment}</p>

                    <div className="flex items-center gap-2 pt-2 border-t border-white/5 text-[11px] text-reckless-acid">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Verified Customer Purchase</span>
                      {rev.fitFeedback && (
                        <span className="text-reckless-muted ml-3">Fit: {rev.fitFeedback}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <ReviewFormModal
        isOpen={reviewModalState.isOpen}
        onClose={() => setReviewModalState((prev) => ({ ...prev, isOpen: false }))}
        productId={reviewModalState.productId}
        productName={reviewModalState.productName}
        orderId={reviewModalState.orderId}
        onReviewSubmitted={async () => {
          await refreshProducts();
        }}
      />
    </div>
  );
};
