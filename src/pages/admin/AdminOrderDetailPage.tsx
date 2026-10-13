import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { WhatsAppIcon } from '../../components/common/WhatsAppIcon';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { OrderStatus } from '../../types/order';
import { CallCustomerModal } from '../../components/admin/CallCustomerModal';
import { UpdateOrderContactModal } from '../../components/customer/UpdateOrderContactModal';
import {
  ArrowLeft,
  PhoneCall,
  MapPin,
  Package,
  ShieldCheck,
  Clock,
  Plus,
  AlertTriangle,
  User,
  Phone,
  FileText,
  Mail,
  MessageSquare,
  Edit3,
} from 'lucide-react';

interface AdminOrderDetailPageProps {
  orderId: string;
  onNavigate: (page: string, params?: any) => void;
}

export const AdminOrderDetailPage: React.FC<AdminOrderDetailPageProps> = ({
  orderId,
  onNavigate,
}) => {
  const { getOrderById, updateOrderStatus, addInternalNote, sendFailedDeliveryAlert } = useOrders();
  const { user } = useAuth();
  const { showToast } = useStore();

  const [callModalOpen, setCallModalOpen] = useState(false);
  const [updateContactModalOpen, setUpdateContactModalOpen] = useState(false);
  const [newInternalNote, setNewInternalNote] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [sendingAlert, setSendingAlert] = useState(false);

  const order = getOrderById(orderId);

  if (!order) {
    return (
      <AdminLayout
        currentPage="admin-orders"
        onNavigate={onNavigate}
        title="ORDER NOT FOUND"
      >
        <div className="p-12 text-center font-mono text-xs text-reckless-muted bg-reckless-card border border-white/10">
          <p>Order #{orderId} could not be located in database.</p>
          <button
            onClick={() => onNavigate('admin-orders')}
            className="streetwear-btn-primary py-2 px-5 text-xs mt-4"
          >
            RETURN TO ORDERS
          </button>
        </div>
      </AdminLayout>
    );
  }

  const handleStatusChange = async (newStatus: OrderStatus) => {
    const adminName = user?.name || 'Admin';
    await updateOrderStatus(order.id, newStatus, adminName);
    showToast('Status Updated', `Order #${order.id} status changed to ${newStatus}`, 'success');
  };

  const handleSendFailedDeliveryNotice = async () => {
    if (!order.customerEmail) {
      showToast('No Email', 'This order does not have an email address recorded.', 'warning');
      return;
    }
    setSendingAlert(true);
    try {
      const res = await sendFailedDeliveryAlert(order.id);
      showToast('Delivery Alert Dispatched', res.message, 'success');
    } catch (e: any) {
      showToast('Dispatch Failed', e.message || 'Could not send failed delivery email.', 'error');
    } finally {
      setSendingAlert(false);
    }
  };

  const handleAddInternalNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInternalNote.trim()) return;
    setSavingNote(true);
    try {
      const adminName = user?.name || 'Admin Officer';
      await addInternalNote(order.id, newInternalNote.trim(), adminName);
      setNewInternalNote('');
      showToast('Internal Note Added', 'Saved note to order audit trail.', 'info');
    } finally {
      setSavingNote(false);
    }
  };

  const rawWaMsg = `Hello ${order.customerName}, this is RECKLESS Streetwear Customer Support regarding your Order #${order.id}. Our courier attempted delivery but was unable to reach you. Please confirm your updated address and delivery time so we can re-dispatch.`;
  const waUrl = `https://wa.me/${order.customerPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(rawWaMsg)}`;

  return (
    <AdminLayout
      currentPage="admin-orders"
      onNavigate={onNavigate}
      title={`ORDER MANAGEMENT #${order.id}`}
      subtitle={`PLACED ON ${order.createdAt} /// CASH ON DELIVERY`}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setCallModalOpen(true)}
            className="streetwear-btn-primary py-2.5 px-4 text-xs flex items-center gap-2 bg-reckless-acid text-black font-bold"
          >
            <PhoneCall className="w-4 h-4" />
            <span>CALL CUSTOMER</span>
          </button>

          <button
            onClick={handleSendFailedDeliveryNotice}
            disabled={sendingAlert}
            className="streetwear-btn-outline py-2.5 px-3 text-xs flex items-center gap-1.5 border-red-500 text-red-400 hover:bg-red-500/10"
            title="Dispatch emergency email notice requesting customer to update phone/address"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{sendingAlert ? 'SENDING...' : 'EMAIL FAILED NOTICE'}</span>
          </button>

          <button
            onClick={() => setUpdateContactModalOpen(true)}
            className="streetwear-btn-outline py-2.5 px-3 text-xs flex items-center gap-1.5"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>EDIT ADDRESS</span>
          </button>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-3 text-xs bg-[#25D366] text-black font-bold flex items-center gap-1.5 rounded hover:bg-[#20bd5a] uppercase"
          >
            <WhatsAppIcon variant="monochrome" className="w-3.5 h-3.5 fill-black" />
            <span>WHATSAPP</span>
          </a>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Back Link & Quick Status Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-reckless-card border border-white/10 p-5 font-mono text-xs">
          <button
            onClick={() => onNavigate('admin-orders')}
            className="flex items-center gap-2 text-reckless-acid hover:underline uppercase"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO ORDER LIST</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-reckless-muted uppercase font-bold">CHANGE STATUS:</span>
            <select
              value={order.orderStatus}
              onChange={(e) => handleStatusChange(e.target.value as OrderStatus)}
              className="bg-reckless-black border border-white/30 px-3 py-1.5 font-bold uppercase text-white focus:outline-none"
            >
              <option value="Pending Confirmation">Pending Confirmation</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Preparing">Preparing</option>
              <option value="Ready for Delivery">Ready for Delivery</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
              <option value="Payment Collected">Payment Collected</option>
              <option value="No Answer">No Answer</option>
              <option value="Cancelled">Cancelled</option>
              <option value="Failed Delivery">Failed Delivery</option>
            </select>
          </div>
        </div>

        {/* 2-Column Main Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Customer & Delivery Column (6 cols) */}
          <div className="lg:col-span-6 space-y-6 font-mono text-xs">
            {/* Customer Details */}
            <div className="bg-reckless-card border border-white/10 p-6 space-y-4">
              <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider border-b border-white/10 pb-2 flex items-center gap-2">
                <User className="w-4 h-4 text-reckless-acid" />
                <span>CUSTOMER & CONTACT</span>
              </h3>

              <div className="space-y-2">
                <div>
                  <span className="text-reckless-muted uppercase block text-[10px]">NAME</span>
                  <span className="font-bold text-white text-sm">{order.customerName}</span>
                </div>

                <div className="flex justify-between items-center pt-1">
                  <div>
                    <span className="text-reckless-muted uppercase block text-[10px]">PRIMARY PHONE</span>
                    <a
                      href={`tel:${order.customerPhone}`}
                      className="font-bold text-reckless-acid text-sm hover:underline flex items-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{order.customerPhone}</span>
                    </a>
                  </div>

                  <button
                    onClick={() => setCallModalOpen(true)}
                    className="px-3 py-1.5 bg-reckless-acid text-black font-bold text-[11px] flex items-center gap-1 hover:bg-white transition-colors uppercase"
                  >
                    <PhoneCall className="w-3 h-3" />
                    <span>CALL</span>
                  </button>
                </div>

                {order.customerEmail && (
                  <div>
                    <span className="text-reckless-muted uppercase block text-[10px]">EMAIL</span>
                    <span className="text-white">{order.customerEmail}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-reckless-card border border-white/10 p-6 space-y-4">
              <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider border-b border-white/10 pb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-reckless-acid" />
                <span>DELIVERY DESTINATION</span>
              </h3>

              <div className="space-y-1.5 text-reckless-offwhite leading-relaxed">
                <p className="font-bold text-white">
                  {order.shippingAddress.governorate} — {order.shippingAddress.city}
                </p>
                <p>{order.shippingAddress.fullAddress}</p>
                {order.shippingAddress.apartmentFloor && (
                  <p className="text-reckless-muted">Floor / Unit: {order.shippingAddress.apartmentFloor}</p>
                )}
                {order.shippingAddress.notes && (
                  <div className="p-3 bg-black/60 border border-white/10 text-reckless-acid text-[11px] mt-2">
                    <span className="font-bold block uppercase text-[10px]">CUSTOMER DELIVERY NOTE:</span>
                    "{order.shippingAddress.notes}"
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Payment & Items Column (6 cols) */}
          <div className="lg:col-span-6 space-y-6 font-mono text-xs">
            {/* Financial Summary */}
            <div className="bg-reckless-card border border-white/10 p-6 space-y-4">
              <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider border-b border-white/10 pb-2 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-reckless-acid" />
                <span>CASH ON DELIVERY SUMMARY</span>
              </h3>

              <div className="space-y-2 text-reckless-muted">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="text-white">{order.subtotal} EGP</span>
                </div>
                {order.discountAmount > 0 && (
                  <div className="flex justify-between text-reckless-acid font-bold">
                    <span>Discount Code ({order.couponCode}):</span>
                    <span>-{order.discountAmount} EGP</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping Fee (COD):</span>
                  <span className="text-white">
                    {order.shippingFee === 0 ? 'FREE' : `${order.shippingFee} EGP`}
                  </span>
                </div>
                <div className="border-t border-white/10 pt-2 flex justify-between text-base font-bold text-white font-display">
                  <span>TOTAL CASH TO COLLECT:</span>
                  <span className="text-reckless-acid text-xl">{order.total} EGP</span>
                </div>
                <div className="flex justify-between items-center text-[11px] pt-1">
                  <span>Payment Status:</span>
                  <span className="stamp-badge border-white/20 text-white uppercase font-bold">
                    {order.paymentStatus}
                  </span>
                </div>
              </div>
            </div>

            {/* Items Table */}
            <div className="bg-reckless-card border border-white/10 p-6 space-y-4">
              <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider border-b border-white/10 pb-2 flex items-center gap-2">
                <Package className="w-4 h-4 text-reckless-acid" />
                <span>ORDERED GARMENTS ({order.items.length})</span>
              </h3>

              <div className="divide-y divide-white/5 space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="pt-3 first:pt-0 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-14 bg-black border border-white/10 shrink-0 overflow-hidden">
                        <img src={item.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-display font-bold text-xs uppercase text-white truncate">
                          {item.productName}
                        </h4>
                        <div className="text-[10px] text-reckless-muted">
                          {item.color} • SIZE {item.size} • SKU: {item.sku}
                        </div>
                        <div className="font-bold text-white text-[11px]">
                          {item.unitPrice} EGP × {item.quantity}
                        </div>
                      </div>
                    </div>

                    <span className="font-bold text-white text-xs">{item.totalPrice} EGP</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CALL CUSTOMER HISTORY & INTERNAL NOTES SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Call History (7 cols) */}
          <div className="lg:col-span-7 bg-reckless-card border border-white/10 p-6 space-y-4 font-mono text-xs">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <span className="font-display font-bold text-sm uppercase text-white tracking-wider flex items-center gap-2">
                <Clock className="w-4 h-4 text-reckless-acid" /> CALL CUSTOMER HISTORY ({order.callHistory?.length || 0})
              </span>
              <button
                onClick={() => setCallModalOpen(true)}
                className="px-3 py-1 bg-reckless-acid text-black font-bold uppercase text-[10px] flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                <span>LOG NEW CALL</span>
              </button>
            </div>

            {(!order.callHistory || order.callHistory.length === 0) ? (
              <div className="py-8 text-center text-reckless-muted border border-white/5 p-4">
                No calls recorded yet for this order. Click "Call Customer" to log outcome.
              </div>
            ) : (
              <div className="space-y-3">
                {order.callHistory.map((call) => (
                  <div key={call.id} className="p-4 bg-reckless-dark border border-white/10 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="stamp-badge border-reckless-acid/50 text-reckless-acid font-bold uppercase">
                        {call.callResult}
                      </span>
                      <span className="text-[11px] text-reckless-muted">{call.timestamp}</span>
                    </div>
                    <p className="text-white text-xs leading-relaxed">{call.internalNote}</p>
                    <div className="text-[10px] text-reckless-muted border-t border-white/5 pt-1.5">
                      Admin: <span className="text-white font-bold">{call.adminName}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Internal Notes Recorder (5 cols) */}
          <div className="lg:col-span-5 bg-reckless-card border border-white/10 p-6 space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-display font-bold text-sm uppercase text-white tracking-wider flex items-center gap-2">
                <FileText className="w-4 h-4 text-reckless-acid" /> INTERNAL NOTES
              </span>
              <span className="text-reckless-accent font-bold text-[10px] flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> INTERNAL ONLY
              </span>
            </div>

            <p className="text-reckless-muted text-[11px]">
              Internal notes are strictly restricted to admin officers and are NEVER visible to customers.
            </p>

            <form onSubmit={handleAddInternalNote} className="space-y-2">
              <textarea
                rows={3}
                required
                value={newInternalNote}
                onChange={(e) => setNewInternalNote(e.target.value)}
                placeholder="Add confidential fulfillment note..."
                className="w-full bg-reckless-black border border-white/20 p-3 text-xs text-white placeholder-white/30 focus:outline-none focus:border-white"
              />
              <button
                type="submit"
                disabled={savingNote}
                className="w-full streetwear-btn-outline py-2 text-xs font-bold uppercase"
              >
                {savingNote ? 'SAVING NOTE...' : 'ADD INTERNAL NOTE'}
              </button>
            </form>

            {/* Existing Notes List */}
            <div className="space-y-2 pt-2 max-h-44 overflow-y-auto pr-1">
              {order.internalNotes && order.internalNotes.map((note, idx) => (
                <div key={idx} className="p-2.5 bg-black/60 border border-white/10 text-[11px] text-reckless-offwhite">
                  {note}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Call Customer Modal */}
      {callModalOpen && (
        <CallCustomerModal
          order={order}
          isOpen={callModalOpen}
          onClose={() => setCallModalOpen(false)}
          onSuccess={() => setCallModalOpen(false)}
        />
      )}

      {/* Update Contact / Address Modal */}
      {updateContactModalOpen && (
        <UpdateOrderContactModal
          order={order}
          isOpen={updateContactModalOpen}
          onClose={() => setUpdateContactModalOpen(false)}
        />
      )}
    </AdminLayout>
  );
};
