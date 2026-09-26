import React, { useState } from 'react';
import { X, PhoneCall, Phone, Clock, AlertTriangle, ShieldCheck, Check } from 'lucide-react';
import { Order, CallResult, OrderStatus } from '../../types/order';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { adminService } from '../../services/adminService';

interface CallCustomerModalProps {
  order: Order;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const CallCustomerModal: React.FC<CallCustomerModalProps> = ({
  order,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { logCallCustomer } = useOrders();
  const { user } = useAuth();
  const { showToast } = useStore();

  const [callResult, setCallResult] = useState<CallResult>('Confirmed');
  const [internalNote, setInternalNote] = useState('');
  const [nextStatus, setNextStatus] = useState<OrderStatus>('Confirmed');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const callResults: { value: CallResult; label: string; suggestedStatus: OrderStatus }[] = [
    { value: 'Confirmed', label: 'Confirmed (Customer verified items & address)', suggestedStatus: 'Confirmed' },
    { value: 'No Answer', label: 'No Answer (Phone rang with no response)', suggestedStatus: 'No Answer' },
    { value: 'Busy', label: 'Busy Line / Call Waiting', suggestedStatus: 'No Answer' },
    { value: 'Wrong Number', label: 'Wrong Number / Number Unreachable', suggestedStatus: 'No Answer' },
    { value: 'Customer Cancelled', label: 'Customer Cancelled (Requested cancellation)', suggestedStatus: 'Cancelled' },
    { value: 'Call Back Later', label: 'Call Back Later (Customer asked for later call)', suggestedStatus: 'Pending Confirmation' },
  ];

  const handleCallResultChange = (result: CallResult) => {
    setCallResult(result);
    const match = callResults.find((r) => r.value === result);
    if (match) {
      setNextStatus(match.suggestedStatus);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const adminName = user?.name || 'Admin Officer';
    const adminId = user?.id || 'adm-01';

    try {
      await logCallCustomer(order.id, callResult, internalNote, adminName, adminId, nextStatus);

      await adminService.recordAuditLog({
        adminId,
        adminName,
        adminRole: user?.role || 'Admin',
        action: 'CALL_CUSTOMER_LOGGED',
        targetEntity: 'Order',
        targetId: order.id,
        details: `Logged phone call result "${callResult}" with note: "${internalNote}". Order status set to "${nextStatus}".`,
      });

      showToast('Call Logged', `Call outcome recorded as ${callResult}. Order status updated.`, 'success');
      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      showToast('Error', 'Failed to log call history.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-reckless-dark border border-white/20 text-reckless-offwhite max-w-2xl w-full p-6 sm:p-8 shadow-2xl animate-fade-in z-10 max-h-[90vh] overflow-y-auto space-y-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-reckless-acid text-black flex items-center justify-center font-bold">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <span className="font-mono text-xs text-reckless-acid uppercase tracking-wider block">
                CALL CUSTOMER CONFIRMATION /// ORDER #{order.id}
              </span>
              <h3 className="font-display font-bold text-lg uppercase text-white">
                CALLING: {order.customerName}
              </h3>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-reckless-muted hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Customer Contact Card */}
        <div className="p-4 bg-reckless-black border border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="font-mono text-xs text-reckless-muted uppercase">PHONE NUMBER</div>
            <a
              href={`tel:${order.shippingAddress.phoneNumber}`}
              className="font-mono text-lg font-bold text-reckless-acid hover:underline flex items-center gap-2 mt-0.5"
            >
              <Phone className="w-4 h-4" />
              <span>{order.shippingAddress.phoneNumber}</span>
            </a>
            <p className="font-mono text-xs text-reckless-muted mt-1">
              {order.shippingAddress.governorate} — {order.shippingAddress.city}, {order.shippingAddress.fullAddress}
            </p>
          </div>

          <div className="text-right sm:border-l sm:border-white/10 sm:pl-4">
            <div className="font-mono text-xs text-reckless-muted uppercase">ORDER VALUE (COD)</div>
            <div className="font-mono text-lg font-bold text-white mt-0.5">{order.total} EGP</div>
            <div className="font-mono text-[10px] text-reckless-muted uppercase">
              {order.items.length} {order.items.length === 1 ? 'ITEM' : 'ITEMS'}
            </div>
          </div>
        </div>

        {/* Call Log Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Call Result Selector */}
          <div className="space-y-2">
            <label className="block font-mono text-xs uppercase text-reckless-muted">
              CALL RESULT / OUTCOME
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {callResults.map((r) => (
                <button
                  type="button"
                  key={r.value}
                  onClick={() => handleCallResultChange(r.value)}
                  className={`p-3 text-left font-mono text-xs border transition-all ${
                    callResult === r.value
                      ? 'border-reckless-acid bg-reckless-charcoal text-white font-bold'
                      : 'border-white/10 text-reckless-muted hover:border-white/30 hover:text-white bg-black/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold">{r.value}</span>
                    {callResult === r.value && <Check className="w-4 h-4 text-reckless-acid" />}
                  </div>
                  <span className="text-[10px] text-reckless-muted block mt-1 leading-snug">
                    {r.label.split('(')[1]?.replace(')', '') || ''}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Internal Notes */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center font-mono text-xs">
              <label className="uppercase text-reckless-muted font-bold">INTERNAL ADMIN NOTE</label>
              <span className="text-reckless-accent text-[11px] font-bold flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> NEVER VISIBLE TO CUSTOMER
              </span>
            </div>
            <textarea
              required
              rows={3}
              value={internalNote}
              onChange={(e) => setInternalNote(e.target.value)}
              placeholder="e.g. Customer confirmed size L for black hoodie, asked to deliver after 4 PM, gate code 2819..."
              className="w-full bg-reckless-black border border-white/20 p-3 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-white"
            />
          </div>

          {/* Next Order Status */}
          <div className="space-y-1.5">
            <label className="block font-mono text-xs uppercase text-reckless-muted">
              UPDATE ORDER STATUS TO:
            </label>
            <select
              value={nextStatus}
              onChange={(e) => setNextStatus(e.target.value as OrderStatus)}
              className="w-full bg-reckless-black border border-white/20 px-3 py-2.5 text-xs font-mono uppercase text-white focus:outline-none focus:border-white"
            >
              <option value="Confirmed">Confirmed</option>
              <option value="Preparing">Preparing</option>
              <option value="Ready for Delivery">Ready for Delivery</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="No Answer">No Answer</option>
              <option value="Cancelled">Cancelled</option>
              <option value="Pending Confirmation">Pending Confirmation (Keep unchanged)</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 flex gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 streetwear-btn-primary py-3 text-xs"
            >
              {isSubmitting ? 'SAVING CALL LOG...' : 'SAVE CALL LOG & UPDATE STATUS'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="streetwear-btn-outline py-3 px-6 text-xs"
            >
              CANCEL
            </button>
          </div>
        </form>

        {/* Existing Call History for this order */}
        {order.callHistory && order.callHistory.length > 0 && (
          <div className="pt-4 border-t border-white/10 space-y-3">
            <h4 className="font-mono text-xs uppercase font-bold text-reckless-muted flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> PREVIOUS CALL LOGS FOR THIS ORDER ({order.callHistory.length})
            </h4>
            <div className="space-y-2">
              {order.callHistory.map((call) => (
                <div key={call.id} className="p-3 bg-black/60 border border-white/10 font-mono text-xs space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-reckless-acid uppercase">{call.callResult}</span>
                    <span className="text-[10px] text-reckless-muted">{call.timestamp}</span>
                  </div>
                  <p className="text-white text-[11px]">{call.internalNote}</p>
                  <div className="text-[10px] text-reckless-muted">Logged by: {call.adminName}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
