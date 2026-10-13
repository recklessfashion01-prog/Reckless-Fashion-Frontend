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
  Search,
  Flame,
  Eye,
} from 'lucide-react';
import { CallCustomerModal } from '../../components/admin/CallCustomerModal';
import { ProductFinancialDetailModal } from '../../components/admin/ProductFinancialDetailModal';
import { ProductFormModal } from '../../components/admin/ProductFormModal';
import { Order } from '../../types/order';
import { Product } from '../../types/product';

interface AdminDashboardPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onNavigate }) => {
  const { orders } = useOrders();
  const { products } = useInventory();
  const [reportData, setReportData] = useState<any>(null);
  const [activeCallOrder, setActiveCallOrder] = useState<Order | null>(null);

  // Financial & Details State
  const [productSearch, setProductSearch] = useState('');
  const [productSort, setProductSort] = useState<'value_desc' | 'revenue_desc' | 'stock_desc' | 'stock_asc'>('value_desc');
  const [selectedFinancialProduct, setSelectedFinancialProduct] = useState<Product | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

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

  // Warehouse Capital & Stock Assets
  const totalWarehouseUnits = products.reduce(
    (sum, p) => sum + p.variants.reduce((vSum, v) => vSum + v.stock, 0),
    0
  );

  const totalWarehouseAssetValue = products.reduce((sum, p) => {
    const price = p.salePrice || p.price;
    const stock = p.variants.reduce((vSum, v) => vSum + v.stock, 0);
    return sum + stock * price;
  }, 0);

  // Low stock calculation
  let lowStockCount = 0;
  products.forEach((p) => {
    p.variants.forEach((v) => {
      if (v.stock <= 4) lowStockCount++;
    });
  });

  // Product Financial Matrix Data
  const productFinancials = products.map((p) => {
    const unitPrice = p.salePrice || p.price;
    const stock = p.variants.reduce((sum, v) => sum + v.stock, 0);
    const inventoryValue = stock * unitPrice;

    let unitsSold = 0;
    let revenueSold = 0;
    orders.forEach((o) => {
      if (o.orderStatus === 'Cancelled') return;
      o.items?.forEach((item) => {
        if (item.productId === p.id) {
          unitsSold += item.quantity;
          revenueSold += item.totalPrice || item.unitPrice * item.quantity;
        }
      });
    });

    return {
      product: p,
      unitPrice,
      stock,
      inventoryValue,
      unitsSold,
      revenueSold,
    };
  });

  const filteredProductFinancials = productFinancials.filter((item) => {
    if (!productSearch.trim()) return true;
    const term = productSearch.toLowerCase();
    return (
      item.product.name.toLowerCase().includes(term) ||
      item.product.category.toLowerCase().includes(term) ||
      item.product.collection.toLowerCase().includes(term)
    );
  });

  filteredProductFinancials.sort((a, b) => {
    if (productSort === 'value_desc') return b.inventoryValue - a.inventoryValue;
    if (productSort === 'revenue_desc') return b.revenueSold - a.revenueSold;
    if (productSort === 'stock_desc') return b.stock - a.stock;
    if (productSort === 'stock_asc') return a.stock - b.stock;
    return 0;
  });

  return (
    <AdminLayout
      currentPage="admin-dashboard"
      onNavigate={onNavigate}
      title="OPERATIONS COMMAND CENTER"
      subtitle="LIVE METRICS, ORDER DISPATCH & INVENTORY RADAR"
      actions={
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onNavigate('admin-product-interest')}
            className="px-3.5 py-2 bg-reckless-acid text-black font-mono font-bold text-xs uppercase flex items-center gap-1.5 hover:bg-white transition-all shadow-sm"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>CUSTOMER INTEREST & BEST SELLERS</span>
          </button>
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
      {/* Top 5 Primary KPI Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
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
            <span>Realized sales</span>
          </div>
        </div>

        {/* Total Warehouse Capital (Money) */}
        <div className="bg-reckless-card border border-reckless-acid/40 p-5 font-mono space-y-2 relative overflow-hidden bg-reckless-dark">
          <div className="flex justify-between items-start text-xs text-reckless-acid">
            <span className="uppercase font-bold">WAREHOUSE CAPITAL</span>
            <Boxes className="w-4 h-4 text-reckless-acid" />
          </div>
          <div className="font-bebas text-3xl sm:text-4xl font-black text-reckless-acid">
            {totalWarehouseAssetValue.toLocaleString()} <span className="text-base text-white">EGP</span>
          </div>
          <div className="text-[11px] text-reckless-muted">
            {totalWarehouseUnits} total stock units
          </div>
        </div>

        {/* Pending Confirmation (Call required) */}
        <div className="bg-reckless-card border border-white/10 p-5 font-mono space-y-2 relative">
          <div className="flex justify-between items-start text-xs text-reckless-muted">
            <span className="uppercase">PENDING CALLS</span>
            <Clock className="w-4 h-4 text-white" />
          </div>
          <div className="font-bebas text-3xl sm:text-4xl font-black text-white">
            {pendingOrders.length} <span className="text-base text-reckless-muted">ORDERS</span>
          </div>
          <div className="text-[11px] text-reckless-muted">
            Awaiting phone confirmation
          </div>
        </div>

        {/* Pending COD Collection */}
        <div className="bg-reckless-card border border-white/10 p-5 font-mono space-y-2">
          <div className="flex justify-between items-start text-xs text-reckless-muted">
            <span className="uppercase">PENDING IN COURIER</span>
            <Truck className="w-4 h-4 text-white" />
          </div>
          <div className="font-bebas text-3xl sm:text-4xl font-black text-white">
            {pendingCOD.toLocaleString()} <span className="text-base text-reckless-muted">EGP</span>
          </div>
          <div className="text-[11px] text-reckless-muted">
            Out for dispatch delivery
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
            Stock ≤ 4 units remaining
          </div>
        </div>
      </div>

      {/* Customer Browsing Interest & Best Seller Quick Radar */}
      <div className="bg-gradient-to-r from-reckless-card via-black to-reckless-card border border-reckless-acid/30 p-4 font-mono text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-reckless-acid/10 border border-reckless-acid/30 text-reckless-acid">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <span className="text-white font-bold uppercase tracking-wider block">
              CUSTOMER INTEREST & BROWSING RADAR
            </span>
            <span className="text-reckless-muted text-[11px] block mt-0.5">
              Track customer curiosity (pieces visited even without purchasing) vs. high priority best-sellers.
            </span>
          </div>
        </div>

        <button
          onClick={() => onNavigate('admin-product-interest')}
          className="px-4 py-2 border border-reckless-acid text-reckless-acid hover:bg-reckless-acid hover:text-black font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 self-start sm:self-auto shrink-0"
        >
          <span>OPEN INTELLIGENCE CONSOLE</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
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

      {/* Product Financials & Inventory Capital Radar */}
      <div className="bg-reckless-card border border-white/10 p-6 space-y-5 font-mono text-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-base uppercase text-white tracking-wider flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-reckless-acid" />
                PRODUCT INVENTORY CAPITAL & MONETARY VALUE
              </span>
              <span className="stamp-badge border-reckless-acid/50 text-reckless-acid text-[10px] bg-black">
                {products.length} PIECES
              </span>
            </div>
            <p className="text-reckless-muted text-[11px] mt-0.5">
              Click on any product to inspect detailed variant money breakdown, stock units, and sales performance.
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <input
                type="text"
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                placeholder="SEARCH PIECES..."
                className="bg-black border border-white/20 pl-8 pr-3 py-1.5 text-xs text-white uppercase placeholder-white/30 focus:outline-none focus:border-white w-44 sm:w-56"
              />
              <Search className="w-3.5 h-3.5 text-reckless-muted absolute left-2.5 top-2.5" />
            </div>

            <select
              value={productSort}
              onChange={(e: any) => setProductSort(e.target.value)}
              className="bg-black border border-white/20 px-3 py-1.5 text-xs text-white uppercase focus:outline-none"
            >
              <option value="value_desc">HIGHEST STOCK VALUE (EGP)</option>
              <option value="revenue_desc">HIGHEST REVENUE SOLD</option>
              <option value="stock_desc">MOST STOCK UNITS</option>
              <option value="stock_asc">LEAST STOCK UNITS</option>
            </select>
          </div>
        </div>

        {/* Product Financials Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-reckless-black border-b border-white/10 uppercase text-reckless-muted text-[11px]">
              <tr>
                <th className="p-3">PRODUCT</th>
                <th className="p-3">CATEGORY</th>
                <th className="p-3">UNIT PRICE</th>
                <th className="p-3 text-center">IN-STOCK UNITS</th>
                <th className="p-3 text-right">INVENTORY VALUE (MONEY)</th>
                <th className="p-3 text-right">TOTAL SOLD</th>
                <th className="p-3 text-center">STATUS</th>
                <th className="p-3 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredProductFinancials.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-reckless-muted italic">
                    No products matching your search filter.
                  </td>
                </tr>
              ) : (
                filteredProductFinancials.map(({ product, unitPrice, stock, inventoryValue, unitsSold, revenueSold }) => {
                  return (
                    <tr
                      key={product.id}
                      onClick={() => setSelectedFinancialProduct(product)}
                      className="hover:bg-white/5 transition-colors cursor-pointer group"
                    >
                      {/* Product Name & Image */}
                      <td className="p-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-black border border-white/20 overflow-hidden shrink-0 group-hover:border-reckless-acid transition-colors">
                            <img
                              src={product.images[0] || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=150&q=80'}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <span className="font-bold text-white uppercase group-hover:text-reckless-acid transition-colors block truncate max-w-[200px] sm:max-w-[260px]">
                              {product.name}
                            </span>
                            <span className="text-[10px] text-reckless-muted">
                              {product.variants.length} SKUs ({product.colors.length} Colors / {product.sizes.length} Sizes)
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="p-3 text-reckless-muted uppercase text-xs">
                        {product.category}
                      </td>

                      {/* Unit Price */}
                      <td className="p-3">
                        <span className="text-white font-bold">{unitPrice} EGP</span>
                        {product.salePrice && product.salePrice < product.price && (
                          <span className="block text-[10px] text-reckless-acid">
                            Sale (was {product.price})
                          </span>
                        )}
                      </td>

                      {/* Stock Units */}
                      <td className="p-3 text-center">
                        <span
                          className={`font-mono font-bold text-sm ${
                            stock === 0
                              ? 'text-red-400'
                              : stock <= 6
                              ? 'text-amber-400'
                              : 'text-white'
                          }`}
                        >
                          {stock}
                        </span>{' '}
                        <span className="text-[10px] text-reckless-muted">PCS</span>
                      </td>

                      {/* Total Inventory Value (Money) */}
                      <td className="p-3 text-right">
                        <span className="font-bebas text-lg text-reckless-acid font-bold block leading-none">
                          {inventoryValue.toLocaleString()} EGP
                        </span>
                        <span className="text-[10px] text-reckless-muted block mt-0.5">
                          In warehouse stock
                        </span>
                      </td>

                      {/* Total Sold */}
                      <td className="p-3 text-right">
                        <span className="font-bold text-white block">
                          {revenueSold.toLocaleString()} EGP
                        </span>
                        <span className="text-[10px] text-reckless-muted block">
                          {unitsSold} pcs sold
                        </span>
                      </td>

                      {/* Status */}
                      <td className="p-3 text-center">
                        {stock === 0 ? (
                          <span className="stamp-badge border-red-500 text-red-400 text-[9px] bg-black">
                            OUT OF STOCK
                          </span>
                        ) : stock <= 6 ? (
                          <span className="stamp-badge border-amber-500 text-amber-300 text-[9px] bg-black">
                            LOW STOCK
                          </span>
                        ) : (
                          <span className="stamp-badge border-emerald-500 text-emerald-400 text-[9px] bg-black">
                            IN STOCK
                          </span>
                        )}
                      </td>

                      {/* Action */}
                      <td className="p-3 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedFinancialProduct(product);
                          }}
                          className="px-3 py-1 bg-white/10 group-hover:bg-reckless-acid text-white group-hover:text-black font-bold uppercase text-[10px] flex items-center gap-1 transition-all ml-auto"
                        >
                          <span>DETAILS</span>
                          <ArrowRight className="w-3 h-3" />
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

      {/* Product Financial Detail Modal */}
      {selectedFinancialProduct && (
        <ProductFinancialDetailModal
          product={selectedFinancialProduct}
          orders={orders}
          isOpen={!!selectedFinancialProduct}
          onClose={() => setSelectedFinancialProduct(null)}
          onEditProduct={(p) => setEditingProduct(p)}
          onNavigate={onNavigate}
        />
      )}

      {/* Edit Product Modal */}
      {editingProduct && (
        <ProductFormModal
          product={editingProduct}
          isOpen={!!editingProduct}
          onClose={() => setEditingProduct(null)}
          onSuccess={() => {
            setEditingProduct(null);
            if (selectedFinancialProduct && selectedFinancialProduct.id === editingProduct.id) {
              const fresh = products.find((p) => p.id === editingProduct.id);
              if (fresh) setSelectedFinancialProduct(fresh);
            }
          }}
        />
      )}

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
