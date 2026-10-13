import React, { useState } from 'react';
import { X, Star, Upload, Check, ShieldCheck } from 'lucide-react';
import { productService } from '../../services/productService';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import { ImageUploader } from '../common/ImageUploader';

interface ReviewFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  productId: string;
  productName: string;
  orderId?: string;
  onReviewSubmitted: () => void;
}

export const ReviewFormModal: React.FC<ReviewFormModalProps> = ({
  isOpen,
  onClose,
  productId,
  productName,
  orderId,
  onReviewSubmitted,
}) => {
  const { user } = useAuth();
  const { showToast } = useStore();

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [fitFeedback, setFitFeedback] = useState<'Runs Small' | 'True to Size' | 'Runs Large'>('True to Size');
  const [images, setImages] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !comment.trim()) {
      showToast('Form Incomplete', 'Please provide a title and your feedback.', 'warning');
      return;
    }

    setSubmitting(true);
    try {
      await productService.submitReview(productId, orderId || 'STORE-VERIFIED', {
        userId: user?.id || 'usr-anon',
        userName: user?.name || 'Verified Customer',
        userAvatar: user?.avatar,
        rating,
        title,
        comment,
        verifiedPurchase: true,
        fitFeedback,
        images,
      });

      showToast(
        'Review Submitted',
        'Thank you! Your review has been submitted for moderation and will appear once approved by our team.',
        'success'
      );
      onReviewSubmitted();
      onClose();
    } catch (err) {
      showToast('Error', 'Failed to submit review. Try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-reckless-dark border border-white/20 text-reckless-offwhite max-w-xl w-full p-6 sm:p-8 shadow-2xl animate-fade-in z-10 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <span className="font-mono text-[10px] text-reckless-acid uppercase tracking-wider block">
              {orderId ? `VERIFIED BUYER REVIEW /// ORDER #${orderId}` : 'VERIFIED BUYER REVIEW'}
            </span>
            <h3 className="font-display font-bold text-lg uppercase text-white tracking-wide">
              RATE & REVIEW: {productName}
            </h3>
          </div>
          <button onClick={onClose} className="p-1.5 text-reckless-muted hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 pt-5">
          {/* Star Rating */}
          <div className="space-y-2">
            <label className="block font-mono text-xs uppercase text-reckless-muted">
              OVERALL RATING: <span className="text-white font-bold">{hoverRating || rating} / 5 STARS</span>
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 text-reckless-muted hover:text-white transition-colors"
                  aria-label={`Rate ${star} stars`}
                >
                  <Star
                    className={`w-7 h-7 ${
                      (hoverRating || rating) >= star
                        ? 'text-reckless-acid fill-reckless-acid'
                        : 'text-white/20'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Fit Feedback */}
          <div className="space-y-2">
            <label className="block font-mono text-xs uppercase text-reckless-muted">
              HOW DOES IT FIT?
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Runs Small', 'True to Size', 'Runs Large'] as const).map((fit) => (
                <button
                  type="button"
                  key={fit}
                  onClick={() => setFitFeedback(fit)}
                  className={`py-2.5 font-mono text-xs uppercase border transition-all ${
                    fitFeedback === fit
                      ? 'border-white bg-white text-black font-bold'
                      : 'border-white/20 text-reckless-muted hover:border-white/40'
                  }`}
                >
                  {fit}
                </button>
              ))}
            </div>
          </div>

          {/* Review Headline */}
          <div className="space-y-1.5">
            <label className="block font-mono text-xs uppercase text-reckless-muted">
              REVIEW HEADLINE
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Heavyweight quality is incredible, perfect boxy drape"
              className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-white"
            />
          </div>

          {/* Review Text */}
          <div className="space-y-1.5">
            <label className="block font-mono text-xs uppercase text-reckless-muted">
              YOUR HONEST REVIEW
            </label>
            <textarea
              required
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell others about the fabric weight, collar structure, sizing and overall feel..."
              className="w-full bg-reckless-black border border-white/20 p-3.5 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-white"
            />
          </div>

          {/* Photo Upload */}
          <div className="space-y-1.5">
            <ImageUploader
              label="FIT PHOTOS / ATTACHMENTS (OPTIONAL)"
              folder="reviews"
              multiple={true}
              maxFiles={4}
              value={images}
              onChange={(newImgs) => setImages(Array.isArray(newImgs) ? newImgs : [newImgs])}
              helpText="Upload real fit shots or fabric close-ups from your device (saved to wwwroot/uploads/reviews/)."
            />
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono text-reckless-muted">
            <ShieldCheck className="w-4 h-4 text-reckless-acid" />
            <span>Review will be tagged with "Verified Delivery Purchase".</span>
          </div>

          <div className="pt-2 flex gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 streetwear-btn-primary py-3.5 text-xs"
            >
              {submitting ? 'POSTING REVIEW...' : 'SUBMIT VERIFIED REVIEW'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="streetwear-btn-outline py-3.5 px-6 text-xs"
            >
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
