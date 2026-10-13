import React, { useState } from 'react';
import { CheckCircle2, Clock, Package, Truck, Check, AlertCircle, PhoneCall, XCircle, Edit3 } from 'lucide-react';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { Order, OrderStatus } from '../../types/order';
import { UpdateOrderContactModal } from './UpdateOrderContactModal';

interface OrderTimelineProps {
  order: Order;
  onRefresh?: () => void;
}

export const OrderTimeline: React.FC<OrderTimelineProps> = ({ order, onRefresh }) => {
  const [updateModalOpen, setUpdateModalOpen] = useState(false);

  const steps: { status: OrderStatus; label: string; desc: string; icon: React.ReactNode }[] = [
    {
      status: 'Pending Confirmation',
      label: 'ORDER PLACED',
      desc: 'Order received. Awaiting telephone confirmation call.',
      icon: <Clock className="w-5 h-5" />,
    },
    {
      status: 'Confirmed',
      label: 'CONFIRMED',
      desc: 'Order details and address confirmed with customer.',
      icon: <PhoneCall className="w-5 h-5" />,
    },
    {
      status: 'Preparing',
      label: 'PREPARING',
      desc: 'Garments quality-checked and packaged in custom dust bag.',
      icon: <Package className="w-5 h-5" />,
    },
    {
      status: 'Out for Delivery',
      label: 'OUT FOR DELIVERY',
      desc: 'Package is with our express courier in your area.',
      icon: <Truck className="w-5 h-5" />,
    },
    {
      status: 'Delivered',
      label: 'DELIVERED',
      desc: 'Order delivered and Cash on Delivery collected.',
      icon: <Check className="w-5 h-5" />,
    },
  ];

  const statusOrder: OrderStatus[] = [
    'Pending Confirmation',
    'Confirmed',
    'Preparing',
    'Ready for Delivery',
    'Out for Delivery',
    'Delivered',
  ];

  const currentIndex = statusOrder.indexOf(order.orderStatus);

  const isCancelled = order.orderStatus === 'Cancelled';
  const isNoAnswer = order.orderStatus === 'No Answer';
  const isFailed = order.orderStatus === 'Failed Delivery';

  const rawWaMsg = `Hello RECKLESS Support, I have a problem with my Order #${order.id}. My delivery attempt failed (unreachable/wrong number) and I would like to update my contact information and re-dispatch my order.`;
  const waUrl = `https://wa.me/201041284366?text=${encodeURIComponent(rawWaMsg)}`;

  return (
    <>
      <div className="bg-reckless-card border border-white/10 p-6 sm:p-8 space-y-6">
        {/* Current Status Header Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <span className="font-mono text-xs uppercase text-reckless-muted block">CURRENT SHIPMENT STATUS</span>
            <h3 className="font-display font-extrabold text-2xl uppercase tracking-wider text-white mt-0.5">
              {order.orderStatus}
            </h3>
          </div>

          <div className="font-mono text-xs text-right sm:border-l sm:border-white/10 sm:pl-6">
            <span className="text-reckless-muted block">ESTIMATED ARRIVAL</span>
            <span className="text-reckless-acid font-bold uppercase">{order.estimatedDelivery}</span>
          </div>
        </div>

        {/* Failed Delivery / Urgent Action Required Banner */}
        {(isFailed || isCancelled || isNoAnswer) && (
          <div className="p-5 bg-red-950/40 border-2 border-red-500 text-white font-mono text-xs space-y-4 rounded shadow-lg">
            <div className="flex items-start gap-3.5">
              <div className="p-2 bg-red-600 text-white rounded shrink-0 mt-0.5">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-red-400 uppercase text-sm">
                    {isFailed
                      ? '⚠️ DELIVERY ATTEMPT FAILED / CUSTOMER UNREACHABLE'
                      : isNoAnswer
                      ? '⚠️ UNABLE TO REACH YOU VIA PHONE'
                      : '⚠️ ORDER CANCELLED AFTER DELIVERY ATTEMPT'}
                  </span>
                </div>
                <p className="text-gray-200 text-xs leading-relaxed">
                  Our courier was unable to reach you at <strong>{order.customerPhone}</strong> or deliver to your destination. The mobile number on your order might have a typo, or you were unavailable.
                </p>
                <p className="text-gray-300 text-[11px]">
                  Please update your phone number / address below or chat with our team on WhatsApp to request an immediate re-dispatch before the package is returned.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-red-500/30">
              <button
                type="button"
                onClick={() => setUpdateModalOpen(true)}
                className="bg-white hover:bg-gray-200 text-black font-bold px-4 py-2.5 rounded text-xs flex items-center gap-2 uppercase tracking-wider transition-colors shadow"
              >
                <Edit3 className="w-4 h-4" />
                <span>UPDATE PHONE & ADDRESS</span>
              </button>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold px-4 py-2.5 rounded text-xs flex items-center gap-2 uppercase tracking-wider transition-colors shadow"
              >
                <WhatsAppIcon variant="monochrome" className="w-4 h-4 fill-black" />
                <span>CHAT ON WHATSAPP (+20 104 128 4366)</span>
              </a>
            </div>
          </div>
        )}

      {/* Visual Timeline Steps */}
      {!isCancelled && (
        <div className="relative pt-4 pb-2">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {steps.map((step, idx) => {
              const isCompleted = currentIndex >= idx && !isCancelled;
              const isCurrent = order.orderStatus === step.status;

              return (
                <div key={step.status} className="flex md:flex-col items-start gap-4 md:gap-3 relative">
                  {/* Step Icon Marker */}
                  <div
                    className={`w-10 h-10 border flex items-center justify-center shrink-0 transition-all ${
                      isCurrent
                        ? 'border-reckless-acid bg-reckless-acid text-black ring-4 ring-reckless-acid/20 scale-110'
                        : isCompleted
                        ? 'border-white bg-white text-black font-bold'
                        : 'border-white/20 bg-reckless-black text-reckless-muted'
                    }`}
                  >
                    {isCompleted && !isCurrent ? <Check className="w-5 h-5" /> : step.icon}
                  </div>

                  {/* Step Text Info */}
                  <div className="space-y-1">
                    <h4
                      className={`font-display font-bold text-xs uppercase tracking-wider ${
                        isCurrent ? 'text-reckless-acid' : isCompleted ? 'text-white' : 'text-reckless-muted'
                      }`}
                    >
                      {step.label}
                    </h4>
                    <p className="font-mono text-[11px] text-reckless-muted leading-tight">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>

    {updateModalOpen && (
      <UpdateOrderContactModal
        order={order}
        isOpen={updateModalOpen}
        onClose={() => setUpdateModalOpen(false)}
        onSuccess={onRefresh}
      />
    )}
  </>
);
};
