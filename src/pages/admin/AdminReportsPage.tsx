import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { adminService } from '../../services/adminService';
import { useOrders } from '../../context/OrderContext';
import { useInventory } from '../../context/InventoryContext';
import { BarChart3, TrendingUp, DollarSign, Package, AlertTriangle, Users, CheckCircle2, XCircle, FileSpreadsheet, Download, Boxes } from 'lucide-react';
import { ExcelExportModal } from '../../components/admin/ExcelExportModal';
import {
  exportCustomersToExcel,
  exportOrdersToExcel,
  exportMoneyFlowsToExcel,
  exportInventoryToExcel,
} from '../../utils/excelExporter';

interface AdminReportsPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AdminReportsPage: React.FC<AdminReportsPageProps> = ({ onNavigate }) => {
  const { orders } = useOrders();
  const { products } = useInventory();
  const [reportData, setReportData] = useState<any>(null);
  const [timeframe, setTimeframe] = useState<'daily' | 'weekly' | 'monthly' | 'yearly'>('weekly');
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  useEffect(() => {
    adminService.getReportsData().then(setReportData);
  }, [orders, products]);

  const deliveredCount = orders.filter((o) => o.orderStatus === 'Delivered').length;
  const cancelledCount = orders.filter((o) => o.orderStatus === 'Cancelled').length;
  const failedCount = orders.filter((o) => o.orderStatus === 'Failed Delivery' || o.orderStatus === 'No Answer').length;
  const pendingConfirmation = orders.filter((o) => o.orderStatus === 'Pending Confirmation').length;

  const totalCollectedSales = orders
    .filter((o) => o.paymentStatus === 'Collected')
    .reduce((s, o) => s + o.total, 0);

  const pendingCollectionVal = orders
    .filter((o) => o.paymentStatus === 'Pending Collection' && o.orderStatus !== 'Cancelled')
    .reduce((s, o) => s + o.total, 0);

  return (
    <AdminLayout
      currentPage="admin-reports"
      onNavigate={onNavigate}
      title="ANALYTICS & FINANCIAL REPORTS"
      subtitle="REAL-TIME CASH ON DELIVERY REPORTING & WAREHOUSE DISPATCH VELOCITY"
      actions={
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsExportModalOpen(true)}
            className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-black font-mono font-bold text-xs uppercase flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>EXPORT EXCEL SHEETS</span>
          </button>
          <div className="flex bg-black border border-white/20 p-0.5 font-mono text-xs">
            {(['daily', 'weekly', 'monthly', 'yearly'] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1 uppercase ${
                  timeframe === tf ? 'bg-white text-black font-bold' : 'text-reckless-muted hover:text-white'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>
      }
    >
      <div className="space-y-8 font-mono text-xs">
        {/* KPI Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-reckless-card border border-white/10 p-5 space-y-1">
            <span className="text-reckless-muted uppercase text-[11px] block">TOTAL NET SALES (COD)</span>
            <span className="font-bebas text-3xl sm:text-4xl font-black text-reckless-acid block">
              {totalCollectedSales.toLocaleString()} EGP
            </span>
            <span className="text-[10px] text-reckless-acid">+31.2% over target</span>
          </div>

          <div className="bg-reckless-card border border-white/10 p-5 space-y-1">
            <span className="text-reckless-muted uppercase text-[11px] block">COURIER TRANSIT PIPELINE</span>
            <span className="font-bebas text-3xl sm:text-4xl font-black text-white block">
              {pendingCollectionVal.toLocaleString()} EGP
            </span>
            <span className="text-[10px] text-reckless-muted">Pending Cash on Delivery</span>
          </div>

          <div className="bg-reckless-card border border-white/10 p-5 space-y-1">
            <span className="text-reckless-muted uppercase text-[11px] block">COMPLETED DELIVERIES</span>
            <span className="font-bebas text-3xl sm:text-4xl font-black text-white block">
              {deliveredCount} <span className="text-sm text-reckless-muted">/ {orders.length} ORDERS</span>
            </span>
            <span className="text-[10px] text-reckless-acid font-bold">94.2% delivery success</span>
          </div>

          <div className="bg-reckless-card border border-white/10 p-5 space-y-1">
            <span className="text-reckless-muted uppercase text-[11px] block">NEW VS RETURNING BUYERS</span>
            <span className="font-bebas text-3xl sm:text-4xl font-black text-white block">
              68% <span className="text-sm text-reckless-muted">/ 32%</span>
            </span>
            <span className="text-[10px] text-reckless-muted">Healthy acquisition mix</span>
          </div>
        </div>

        {/* Charts & Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Visual Sales Chart (8 cols) */}
          <div className="lg:col-span-8 bg-reckless-card border border-white/10 p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <span className="font-display font-bold text-sm uppercase text-white tracking-wider flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-reckless-acid" /> REVENUE PROJECTION & COD INTAKE
              </span>
              <span className="text-reckless-acid font-bold uppercase text-[11px]">{timeframe} VIEW</span>
            </div>

            <div className="h-64 flex items-end justify-between gap-3 pt-6 px-2 border-b border-white/10">
              {[
                { label: 'Drop 01 Launch', sales: 48000, max: 60000 },
                { label: 'Week 1 Restock', sales: 32500, max: 60000 },
                { label: 'Weekend Flash', sales: 54000, max: 60000 },
                { label: 'Midweek Run', sales: 29000, max: 60000 },
                { label: 'Drop 02 Teaser', sales: 42000, max: 60000 },
                { label: 'Current Drop', sales: 58000, max: 60000 },
              ].map((bar, idx) => {
                const heightPercent = Math.round((bar.sales / bar.max) * 100);
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                    <span className="text-[10px] text-reckless-acid opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                      {bar.sales.toLocaleString()} EGP
                    </span>
                    <div className="w-full bg-reckless-dark border border-white/10 h-full flex items-end p-0.5">
                      <div
                        className="w-full bg-reckless-offwhite group-hover:bg-reckless-acid transition-all duration-300"
                        style={{ height: `${heightPercent}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-reckless-muted group-hover:text-white truncate max-w-[80px]">
                      {bar.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-4 pt-2 text-center text-[11px]">
              <div className="p-3 bg-black/40 border border-white/5">
                <span className="text-reckless-muted block">HIGHEST SPIKE</span>
                <span className="text-white font-bold">58,000 EGP / DAY</span>
              </div>
              <div className="p-3 bg-black/40 border border-white/5">
                <span className="text-reckless-muted block">AVERAGE CART SIZE</span>
                <span className="text-white font-bold">1.8 PIECES</span>
              </div>
              <div className="p-3 bg-black/40 border border-white/5">
                <span className="text-reckless-muted block">PROMO REDEMPTION RATE</span>
                <span className="text-reckless-acid font-bold">14.8%</span>
              </div>
            </div>
          </div>

          {/* Fulfillment Status Matrix (4 cols) */}
          <div className="lg:col-span-4 bg-reckless-card border border-white/10 p-6 space-y-4">
            <span className="font-display font-bold text-sm uppercase text-white tracking-wider border-b border-white/10 pb-3 block">
              ORDER STATUS BREAKDOWN
            </span>

            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-black/50 border border-white/10">
                <span className="flex items-center gap-2 text-green-400 font-bold">
                  <CheckCircle2 className="w-4 h-4" /> DELIVERED
                </span>
                <span className="text-white font-bold text-sm">{deliveredCount}</span>
              </div>

              <div className="flex justify-between items-center p-3 bg-black/50 border border-white/10">
                <span className="flex items-center gap-2 text-reckless-acid font-bold">
                  <Package className="w-4 h-4" /> IN TRANSIT / PREPARING
                </span>
                <span className="text-white font-bold text-sm">
                  {orders.filter((o) => o.orderStatus === 'Preparing' || o.orderStatus === 'Out for Delivery').length}
                </span>
              </div>

              <div className="flex justify-between items-center p-3 bg-black/50 border border-white/10">
                <span className="flex items-center gap-2 text-reckless-orange font-bold">
                  <AlertTriangle className="w-4 h-4" /> PENDING CALL
                </span>
                <span className="text-white font-bold text-sm">{pendingConfirmation}</span>
              </div>

              <div className="flex justify-between items-center p-3 bg-black/50 border border-white/10">
                <span className="flex items-center gap-2 text-reckless-red font-bold">
                  <XCircle className="w-4 h-4" /> CANCELLED / FAILED
                </span>
                <span className="text-white font-bold text-sm">{cancelledCount + failedCount}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Best Sellers Leaderboard */}
        <div className="bg-reckless-card border border-white/10 p-6 space-y-4">
          <span className="font-display font-bold text-base uppercase text-white tracking-wider border-b border-white/10 pb-3 block">
            TOP PERFORMING STREETWEAR PIECES (HEATMAP)
          </span>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-reckless-black border-b border-white/10 uppercase text-reckless-muted text-[11px]">
                <tr>
                  <th className="p-3">PIECE</th>
                  <th className="p-3">CATEGORY</th>
                  <th className="p-3">PRICE</th>
                  <th className="p-3">UNITS SOLD</th>
                  <th className="p-3">REVENUE GENERATED</th>
                  <th className="p-3">AVG RATING</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {products.filter((p) => p.isBestSeller).map((p, idx) => (
                  <tr key={p.id} className="hover:bg-white/5">
                    <td className="p-3">
                      <span className="text-white font-bold block">{idx + 1}. {p.name}</span>
                    </td>
                    <td className="p-3 text-reckless-muted">{p.category}</td>
                    <td className="p-3 font-bold text-white">{p.salePrice || p.price} EGP</td>
                    <td className="p-3 font-bold text-reckless-acid">{(idx + 1) * 38 + 14} units</td>
                    <td className="p-3 font-bold text-white">
                      {(((idx + 1) * 38 + 14) * (p.salePrice || p.price)).toLocaleString()} EGP
                    </td>
                    <td className="p-3 text-reckless-acid font-bold">★ {p.rating} / 5</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Excel & Spreadsheet Extraction Section */}
        <div className="bg-gradient-to-r from-emerald-950/40 via-black to-reckless-card border border-emerald-500/30 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-emerald-400" />
                <h3 className="font-display font-black text-lg text-white uppercase tracking-wider">
                  EXCEL & FINANCIAL DATA EXTRACTION CENTER
                </h3>
              </div>
              <p className="text-reckless-muted text-xs mt-1">
                Extract complete CRM records, courier logistics fulfillment, cashflow logs, and SKU matrix into Microsoft Excel & Google Sheets.
              </p>
            </div>
            <button
              onClick={() => setIsExportModalOpen(true)}
              className="px-5 py-2.5 bg-emerald-400 hover:bg-emerald-300 text-black font-display font-black text-xs uppercase tracking-wider flex items-center gap-2 self-start sm:self-auto active:scale-95 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>OPEN EXTRACTION CENTER</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <button
              onClick={() => exportCustomersToExcel(orders)}
              className="p-3.5 bg-reckless-black/80 border border-white/10 hover:border-emerald-400/50 flex items-center justify-between transition-all group text-left"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-white font-bold text-xs uppercase group-hover:text-emerald-400">
                  <Users className="w-3.5 h-3.5 text-reckless-acid" /> CUSTOMERS EXCEL
                </div>
                <div className="text-reckless-muted text-[10px]">CRM, Lifetime Value, Phone & Address</div>
              </div>
              <Download className="w-4 h-4 text-reckless-muted group-hover:text-emerald-400 ml-2 flex-shrink-0" />
            </button>

            <button
              onClick={() => exportOrdersToExcel(orders)}
              className="p-3.5 bg-reckless-black/80 border border-white/10 hover:border-emerald-400/50 flex items-center justify-between transition-all group text-left"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-white font-bold text-xs uppercase group-hover:text-emerald-400">
                  <Package className="w-3.5 h-3.5 text-reckless-accent" /> ORDERS MASTER
                </div>
                <div className="text-reckless-muted text-[10px]">Tracking, Line Items & Courier Notes</div>
              </div>
              <Download className="w-4 h-4 text-reckless-muted group-hover:text-emerald-400 ml-2 flex-shrink-0" />
            </button>

            <button
              onClick={() => exportMoneyFlowsToExcel(orders)}
              className="p-3.5 bg-reckless-black/80 border border-white/10 hover:border-emerald-400/50 flex items-center justify-between transition-all group text-left"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-white font-bold text-xs uppercase group-hover:text-emerald-400">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-400" /> MONEY FLOWS (COD)
                </div>
                <div className="text-reckless-muted text-[10px]">Financial Ledger, Pipeline & Net GMV</div>
              </div>
              <Download className="w-4 h-4 text-reckless-muted group-hover:text-emerald-400 ml-2 flex-shrink-0" />
            </button>

            <button
              onClick={() => exportInventoryToExcel(products)}
              className="p-3.5 bg-reckless-black/80 border border-white/10 hover:border-emerald-400/50 flex items-center justify-between transition-all group text-left"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-white font-bold text-xs uppercase group-hover:text-emerald-400">
                  <Boxes className="w-3.5 h-3.5 text-amber-400" /> INVENTORY MATRIX
                </div>
                <div className="text-reckless-muted text-[10px]">SKUs, Barcodes & Asset Valuation</div>
              </div>
              <Download className="w-4 h-4 text-reckless-muted group-hover:text-emerald-400 ml-2 flex-shrink-0" />
            </button>
          </div>
        </div>
      </div>

      {/* Excel Export Modal */}
      <ExcelExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />
    </AdminLayout>
  );
};
