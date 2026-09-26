import React from 'react';
import { CheckCircle2, Clock, Package, Truck, Check, AlertCircle, PhoneCall, XCircle } from 'lucide-react';
import { Order, OrderStatus } from '../../types/order';

interface OrderTimelineProps {
  order: Order;
}

export const OrderTimeline: React.FC<OrderTimelineProps> = ({ order }) => {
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

  return (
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

      {/* Exception Status Banner if any */}
      {isCancelled && (
        <div className="p-4 bg-red-950/40 border border-reckless-red text-reckless-red font-mono text-xs flex items-center gap-3">
          <XCircle className="w-5 h-5 shrink-0" />
          <div>
            <span className="font-bold uppercase">ORDER HAS BEEN CANCELLED</span>
            <p className="text-white/70 mt-0.5">This order is no longer active. Contact support if you have questions.</p>
          </div>
        </div>
      )}

      {isNoAnswer && (
        <div className="p-4 bg-amber-950/40 border border-reckless-orange text-reckless-orange font-mono text-xs flex items-center gap-3">
          <PhoneCall className="w-5 h-5 shrink-0" />
          <div>
            <span className="font-bold uppercase">UNABLE TO REACH VIA PHONE</span>
            <p className="text-white/70 mt-0.5">Our team attempted to call you to confirm order delivery. We will retry shortly.</p>
          </div>
        </div>
      )}

      {isFailed && (
        <div className="p-4 bg-red-950/40 border border-reckless-red text-reckless-red font-mono text-xs flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <div>
            <span className="font-bold uppercase">DELIVERY ATTEMPT FAILED</span>
            <p className="text-white/70 mt-0.5">Courier was unable to complete delivery. Our support team will reach out to reschedule.</p>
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
  );
};
