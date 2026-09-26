import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useOrders } from '../../context/OrderContext';
import { useInventory } from '../../context/InventoryContext';
import { adminService } from '../../services/adminService';
import {
  TrendingUp,
  ShoppingBag,
  Clock,
  CheckCircle2,
  Truck,
  AlertTriangle,
  Boxes,
  Plus,
  ArrowRight,
  PhoneCall,
  DollarSign,
  BarChart3,
} from 'lucide-react';
import { CallCustomerModal } from '../../components/admin/CallCustomerModal';
import { Order } from '../../types/order';

interface AdminDashboardPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onNavigate }) => {
  const { orders } = useOrders();
  const { products } = useInventory();
  const [reportData, setReportData] = useState<any>(null);
  const [activeCallOrder, setActiveCallOrder] = useState<Order | null>(null);

  useEffect(() => {
    adminService.getReportsData().then(setReportData);
  }, [orders, products]);

  // Calculations
  const pendingOrders = orders.filter((o) => o.orderStatus === 'Pending Confirmation');
  const confirmedOrders = orders.filter((o) => o.orderStatus === 'Confirmed' || o.orderStatus === 'Preparing');
  const deliveredOrders = orders.filter((o) => o.orderStatus === 'Delivered');
  const totalCODCollected = orders
    .filter((o) => o.paymentStatus === 'Collected')
    .reduce((s, o) => s + o.total, 0);
  const pendingCOD = orders
    .filter((o) => o.paymentStatus === 'Pending Collection' && o.orderStatus !== 'Cancelled')
    .reduce((s, o) => s + o.total, 0);

  // Low stock calculation
  let lowStockCount = 0;
  products.forEach((p) => {
    p.variants.forEach((v) => {
      if (v.stock <= 4) lowStockCount++;
    });
  });

  return (
    <AdminLayout
      currentPage="admin-dashboard"
      onNavigate={onNavigate}
      title="OPERATIONS COMMAND CENTER"
      subtitle="LIVE METRICS, ORDER DISPATCH & INVENTORY RADAR"
      actions={
        <div className="flex gap-2">
          <button
            onClick={() => onNavigate('admin-products', { action: 'new' })}
            className="streetwear-btn-primary py-2 px-3 text-xs flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>NEW PIECE</span>
          </button>
        </div>
      }
    >
      {/* Top 4 Primary KPI Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Today's Sales */}
        <div className="bg-reckless-card border border-white/10 p-5 font-mono space-y-2 relative overflow-hidden">
          <div className="flex justify-between items-start text-xs text-reckless-muted">
            <span className="uppercase">TOTAL COD REVENUE</span>
            <DollarSign className="w-4 h-4 text-reckless-acid" />
          </div>
          <div className="font-bebas text-3xl sm:text-4xl font-black text-white">
            {totalCODCollected.toLocaleString()} <span className="text-base text-reckless-acid">EGP</span>
          </div>
          <div className="text-[11px] text-reckless-acid flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+24.5% vs previous drop</span>
          </div>
        </div>

        {/* Pending Confirmation (Call required) */}
        <div className="bg-reckless-card border border-reckless-acid/50 p-5 font-mono space-y-2 relative bg-reckless-dark">
          <div className="flex justify-between items-start text-xs text-reckless-acid">
            <span className="uppercase font-bold">PENDING PHONE CALL</span>
            <Clock className="w-4 h-4" />
          </div>
          <div className="font-bebas text-3xl sm:text-4xl font-black text-reckless-acid">
            {pendingOrders.length} <span className="text-base text-white">ORDERS</span>
          </div>
          <div className="text-[11px] text-reckless-muted">
            Awaiting phone confirmation from ops team
          </div>
        </div>

        {/* Pending COD Collection */}
        <div className="bg-reckless-card border border-white/10 p-5 font-mono space-y-2">
          <div className="flex justify-between items-start text-xs text-reckless-muted">
            <span className="uppercase">PENDING COD IN COURIER</span>
            <Truck className="w-4 h-4 text-white" />
          </div>
          <div className="font-bebas text-3xl sm:text-4xl font-black text-white">
            {pendingCOD.toLocaleString()} <span className="text-base text-reckless-muted">EGP</span>
          </div>
          <div className="text-[11px] text-reckless-muted">
            Out with courier / dispatch hubs
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-reckless-card border border-amber-900/60 p-5 font-mono space-y-2">
          <div className="flex justify-between items-start text-xs text-reckless-orange">
            <span className="uppercase font-bold">LOW STOCK VARIANTS</span>
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div className="font-bebas text-3xl sm:text-4xl font-black text-reckless-orange">
            {lowStockCount} <span className="text-base text-white">VARIANTS</span>
          </div>
          <div className="text-[11px] text-reckless-muted">
            Stock &le; 4 units remaining in matrix
          </div>
        </div>
      </div>

      {/* Sales Trend Chart & Quick Dispatch Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sales Chart (8 cols) */}
        <div className="lg:col-span-8 bg-reckless-card border border-white/10 p-6 space-y-6 font-mono text-xs">
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <div>
              <span className="font-display font-bold text-sm uppercase text-white tracking-wider flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-reckless-acid" /> WEEKLY REVENUE & ORDER VOLUME
              </span>
              <p className="text-reckless-muted text-[11px] mt-0.5">
                Cash on Delivery daily volume trends (EGP)
              </p>
            </div>
            <span className="stamp-badge border-reckless-acid text-reckless-acid text-[10px]">
              DROP 01 PERFORMANCE
            </span>
          </div>

          {/* SVG Bar & Line Visualizer */}
          <div className="h-60 w-full flex items-end justify-between gap-3 pt-6 px-2 border-b border-white/10">
            {[
              { day: 'MON', val: 4200, count: 3 },
              { day: 'TUE', val: 6850, count: 5 },
              { day: 'WED', val: 9100, count: 7 },
              { day: 'THU', val: 11400, count: 8 },
              { day: 'FRI', val: 18500, count: 14 },
              { day: 'SAT', val: 22300, count: 16 },
              { day: 'SUN', val: 14200, count: 10 },
            ].map((d) => {
              const heightPercent = Math.round((d.val / 24000) * 100);
              return (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <span className="text-[10px] text-reckless-acid opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                    {d.val} EGP
                  </span>
                  <div className="w-full bg-reckless-dark border border-white/10 h-full flex items-end p-0.5 relative">
                    <div
                      className="w-full bg-reckless-offwhite group-hover:bg-reckless-acid transition-all duration-300"
                      style={{ height: `${heightPercent}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-bold text-reckless-muted group-hover:text-white">
                    {d.day}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center text-[11px] text-reckless-muted">
            <span>Average Order Value (AOV): <strong className="text-white">1,640 EGP</strong></span>
            <span>Delivered Success Rate: <strong className="text-reckless-acid">94.2%</strong></span>
          </div>
        </div>

        {/* Priority Phone Confirmation Queue (4 cols) */}
        <div className="lg:col-span-4 bg-reckless-card border border-white/10 p-6 space-y-4 font-mono text-xs">
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <span className="font-display font-bold text-sm uppercase text-white tracking-wider flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-reckless-acid" /> CALL DISPATCH QUEUE
            </span>
            <span className="text-reckless-acid font-bold">{pendingOrders.length}</span>
          </div>

          <p className="text-reckless-muted text-[11px]">
            New orders requiring phone call verification before warehouse packing.
          </p>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {pendingOrders.length === 0 ? (
              <div className="py-8 text-center text-reckless-muted border border-white/5 p-4">
                All incoming orders confirmed. No pending calls in queue.
              </div>
            ) : (
              pendingOrders.map((ord) => (
                <div key={ord.id} className="p-3 bg-reckless-dark border border-white/10 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-bold text-white uppercase block">{ord.customerName}</span>
                      <span className="text-reckless-acid font-bold">{ord.customerPhone}</span>
                    </div>
                    <span className="text-[10px] text-reckless-muted">#{ord.id}</span>
                  </div>

                  <div className="text-[11px] text-reckless-muted">
                    {ord.shippingAddress.governorate} • {ord.total} EGP
                  </div>

                  <button
                    onClick={() => setActiveCallOrder(ord)}
                    className="w-full streetwear-btn-primary py-2 text-[11px] flex items-center justify-center gap-1.5"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>CALL & LOG RESULT</span>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Recent Orders Stream */}
      <div className="bg-reckless-card border border-white/10 p-6 space-y-4 font-mono text-xs">
        <div className="flex justify-between items-center border-b border-white/10 pb-3">
          <span className="font-display font-bold text-base uppercase text-white tracking-wider">
            RECENT ORDERS FEED
          </span>
          <button
            onClick={() => onNavigate('admin-orders')}
            className="text-reckless-acid hover:underline uppercase"
          >
            VIEW ALL {orders.length} ORDERS
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-reckless-black border-b border-white/10 uppercase text-reckless-muted text-[11px]">
              <tr>
                <th className="p-3">ORDER #</th>
                <th className="p-3">CUSTOMER</th>
                <th className="p-3">PHONE</th>
                <th className="p-3">GOVERNORATE</th>
                <th className="p-3">STATUS</th>
                <th className="p-3">TOTAL (COD)</th>
                <th className="p-3 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {orders.slice(0, 5).map((o) => (
                <tr key={o.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-3 font-bold text-white">#{o.id}</td>
                  <td className="p-3 text-reckless-offwhite">{o.customerName}</td>
                  <td className="p-3 text-reckless-acid">{o.customerPhone}</td>
                  <td className="p-3 text-reckless-muted">{o.shippingAddress.governorate}</td>
                  <td className="p-3">
                    <span className="stamp-badge border-white/20 text-[10px] text-reckless-offwhite">
                      {o.orderStatus}
                    </span>
                  </td>
                  <td className="p-3 font-bold text-white">{o.total} EGP</td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => onNavigate('admin-order-detail', { orderId: o.id })}
                      className="px-3 py-1 bg-white text-black font-bold uppercase text-[10px] hover:bg-reckless-offwhite"
                    >
                      MANAGE
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Call Customer Modal */}
      {activeCallOrder && (
        <CallCustomerModal
          order={activeCallOrder}
          isOpen={!!activeCallOrder}
          onClose={() => setActiveCallOrder(null)}
          onSuccess={() => setActiveCallOrder(null)}
        />
      )}
    </AdminLayout>
  );
};
