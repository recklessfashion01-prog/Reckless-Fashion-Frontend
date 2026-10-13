import React, { useState, useMemo } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useOrders } from '../../context/OrderContext';
import { Order, OrderStatus } from '../../types/order';
import { Search, Filter, PhoneCall, Eye, ArrowUpDown, Clock, CheckCircle2, AlertTriangle, FileSpreadsheet, Download } from 'lucide-react';
import { CallCustomerModal } from '../../components/admin/CallCustomerModal';
import { exportOrdersToExcel } from '../../utils/excelExporter';

interface AdminOrdersPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AdminOrdersPage: React.FC<AdminOrdersPageProps> = ({ onNavigate }) => {
  const { orders, updateOrderStatus } = useOrders();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [activeCallOrder, setActiveCallOrder] = useState<Order | null>(null);

  const statuses: (OrderStatus | 'all')[] = [
    'all',
    'Pending Confirmation',
    'Confirmed',
    'Preparing',
    'Ready for Delivery',
    'Out for Delivery',
    'Delivered',
    'No Answer',
    'Cancelled',
    'Failed Delivery',
  ];

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      // Status filter
      if (statusFilter !== 'all' && o.orderStatus !== statusFilter) {
        return false;
      }

      // Search filter
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase().trim();
        const matchId = o.id.toLowerCase().includes(term);
        const matchName = o.customerName.toLowerCase().includes(term);
        const matchPhone = o.customerPhone.includes(term) || o.shippingAddress.phoneNumber.includes(term);
        const matchGov = o.shippingAddress.governorate.toLowerCase().includes(term);
        const matchCity = o.shippingAddress.city.toLowerCase().includes(term);
        if (!matchId && !matchName && !matchPhone && !matchGov && !matchCity) {
          return false;
        }
      }

      return true;
    });
  }, [orders, statusFilter, searchTerm]);

  const handleQuickStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    await updateOrderStatus(orderId, newStatus, 'Store Admin');
  };

  return (
    <AdminLayout
      currentPage="admin-orders"
      onNavigate={onNavigate}
      title="ORDER MANAGEMENT & FULFILLMENT"
      subtitle={`MANAGING ${orders.length} TOTAL CASH ON DELIVERY ORDERS`}
      actions={
        <div className="flex items-center gap-2">
          <button
            onClick={() => exportOrdersToExcel(filteredOrders)}
            className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-mono font-bold text-xs uppercase flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>EXPORT {filteredOrders.length === orders.length ? 'ALL' : `${filteredOrders.length}`} ORDERS EXCEL</span>
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Search & Filter Bar */}
        <div className="bg-reckless-card border border-white/10 p-5 space-y-4 font-mono text-xs">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="SEARCH ORDER #, CUSTOMER NAME, PHONE, GOVERNORATE..."
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-white uppercase"
              />
              <Search className="w-4 h-4 text-reckless-muted absolute right-3 top-3" />
            </div>

            {/* Status Filter */}
            <div className="w-full md:w-64">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 uppercase text-white focus:outline-none"
              >
                <option value="all">ALL STATUSES ({orders.length})</option>
                {statuses.filter((s) => s !== 'all').map((st) => (
                  <option key={st} value={st}>
                    {st} ({orders.filter((o) => o.orderStatus === st).length})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Filter Badges */}
          <div className="flex flex-wrap gap-2 pt-1">
            {statuses.map((st) => {
              const count = st === 'all' ? orders.length : orders.filter((o) => o.orderStatus === st).length;
              const isSelected = statusFilter === st;

              return (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1 text-[11px] font-mono uppercase border transition-all ${
                    isSelected
                      ? 'border-reckless-acid bg-reckless-acid text-black font-bold'
                      : 'border-white/15 text-reckless-muted hover:border-white hover:text-white bg-black/40'
                  }`}
                >
                  <span>{st === 'all' ? 'ALL' : st}</span>
                  <span className="ml-1.5 opacity-70">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-reckless-card border border-white/10 overflow-hidden font-mono text-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-reckless-black border-b border-white/10 uppercase text-reckless-muted text-[11px]">
                <tr>
                  <th className="p-3.5">ORDER ID</th>
                  <th className="p-3.5">DATE</th>
                  <th className="p-3.5">CUSTOMER</th>
                  <th className="p-3.5">PHONE / DESTINATION</th>
                  <th className="p-3.5">ITEMS & SKUS</th>
                  <th className="p-3.5">TOTAL (COD)</th>
                  <th className="p-3.5">STATUS</th>
                  <th className="p-3.5 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-reckless-muted">
                      No orders match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => {
                    const isPending = order.orderStatus === 'Pending Confirmation';

                    return (
                      <tr key={order.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-3.5 font-bold text-white whitespace-nowrap">
                          #{order.id}
                        </td>
                        <td className="p-3.5 text-reckless-muted whitespace-nowrap">
                          {order.createdAt.split(' ')[0]}
                          <span className="block text-[10px]">{order.createdAt.split(' ')[1]}</span>
                        </td>
                        <td className="p-3.5 font-bold text-white whitespace-nowrap">
                          {order.customerName}
                        </td>
                        <td className="p-3.5 whitespace-nowrap">
                          <span className="text-reckless-acid font-bold block">{order.customerPhone}</span>
                          <span className="text-reckless-muted text-[11px] block">
                            {order.shippingAddress.governorate}, {order.shippingAddress.city}
                          </span>
                        </td>
                        <td className="p-3.5">
                          <span className="font-bold text-white">{order.items.length} garments</span>
                          <div className="text-[10px] text-reckless-muted truncate max-w-[160px]">
                            {order.items.map((i) => `${i.size}/${i.color}`).join(' • ')}
                          </div>
                        </td>
                        <td className="p-3.5 whitespace-nowrap">
                          <span className="font-bold text-white">{order.total} EGP</span>
                          <span className="text-[10px] text-reckless-muted block">{order.paymentStatus}</span>
                        </td>
                        <td className="p-3.5 whitespace-nowrap">
                          <select
                            value={order.orderStatus}
                            onChange={(e) => handleQuickStatusChange(order.id, e.target.value as OrderStatus)}
                            className={`bg-reckless-black border px-2.5 py-1 text-[11px] font-bold uppercase focus:outline-none ${
                              isPending
                                ? 'border-reckless-acid text-reckless-acid'
                                : order.orderStatus === 'Delivered'
                                ? 'border-green-500 text-green-400'
                                : order.orderStatus === 'Cancelled'
                                ? 'border-red-500 text-red-400'
                                : 'border-white/20 text-white'
                            }`}
                          >
                            {statuses.filter((s) => s !== 'all').map((st) => (
                              <option key={st} value={st} className="bg-black text-white">
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="p-3.5 text-right whitespace-nowrap space-x-2">
                          <button
                            onClick={() => setActiveCallOrder(order)}
                            className="p-1.5 border border-reckless-acid/50 text-reckless-acid hover:bg-reckless-acid hover:text-black transition-colors"
                            title="Call Customer Confirmation"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => onNavigate('admin-order-detail', { orderId: order.id })}
                            className="px-3 py-1.5 bg-white text-black font-bold uppercase text-[11px] hover:bg-reckless-offwhite transition-colors"
                          >
                            DETAILS
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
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
