import React, { useState } from 'react';
import { X, FileSpreadsheet, Download, CheckCircle2, Users, Package, DollarSign, Boxes, Tag, ShieldCheck } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import { useInventory } from '../../context/InventoryContext';
import { adminService } from '../../services/adminService';
import { Coupon } from '../../types/coupon';
import {
  exportCustomersToExcel,
  exportOrdersToExcel,
  exportMoneyFlowsToExcel,
  exportInventoryToExcel,
  exportCouponsToExcel,
} from '../../utils/excelExporter';

interface ExcelExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'all' | 'customers' | 'orders' | 'money' | 'inventory' | 'coupons';
}

export const ExcelExportModal: React.FC<ExcelExportModalProps> = ({ isOpen, onClose, defaultTab = 'all' }) => {
  const { orders } = useOrders();
  const { products } = useInventory();
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      adminService.getCoupons().then(setCoupons).catch(() => setCoupons([]));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Counts
  const totalOrdersCount = orders.length;
  const uniqueCustomersCount = new Set(orders.map((o) => o.customerPhone || o.customerEmail)).size;
  const totalVariantsCount = products.reduce((s, p) => s + p.variants.length, 0);
  const totalCollectedCOD = orders
    .filter((o) => o.paymentStatus === 'Collected')
    .reduce((s, o) => s + o.total, 0);

  const handleExport = (type: string) => {
    switch (type) {
      case 'customers':
        exportCustomersToExcel(orders);
        setDownloadSuccess('Customers Excel Sheet generated & downloaded successfully!');
        break;
      case 'orders':
        exportOrdersToExcel(orders);
        setDownloadSuccess('Orders Master Excel Sheet generated & downloaded successfully!');
        break;
      case 'money':
        exportMoneyFlowsToExcel(orders);
        setDownloadSuccess('Money Flows & Cash Flow Ledger generated & downloaded successfully!');
        break;
      case 'inventory':
        exportInventoryToExcel(products);
        setDownloadSuccess('Inventory Stock & SKU Matrix generated & downloaded successfully!');
        break;
      case 'coupons':
        exportCouponsToExcel(coupons, orders);
        setDownloadSuccess('Coupons Performance Sheet generated & downloaded successfully!');
        break;
      case 'all':
        exportCustomersToExcel(orders);
        setTimeout(() => exportOrdersToExcel(orders), 300);
        setTimeout(() => exportMoneyFlowsToExcel(orders), 600);
        setTimeout(() => exportInventoryToExcel(products), 900);
        setTimeout(() => exportCouponsToExcel(coupons, orders), 1200);
        setDownloadSuccess('All 5 Excel Master Sheets generated & downloaded successfully!');
        break;
    }

    setTimeout(() => {
      setDownloadSuccess(null);
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="bg-reckless-card border border-white/20 w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-reckless-black">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display font-black text-xl text-white uppercase tracking-wider">
                EXCEL & SPREADSHEET EXTRACTION CENTER
              </h2>
              <p className="font-mono text-xs text-reckless-muted uppercase tracking-widest mt-0.5">
                EXPORT LIVE SYSTEM DATA INTO EXCEL (.XLSX / .CSV) COMPATIBLE SHEETS
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-reckless-muted hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Alert */}
        {downloadSuccess && (
          <div className="bg-emerald-950/60 border-b border-emerald-500/40 p-3 px-6 flex items-center gap-2 text-emerald-300 font-mono text-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>{downloadSuccess}</span>
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 font-mono text-xs">
          {/* Master One-Click Banner */}
          <div className="bg-gradient-to-r from-emerald-950/40 via-black to-reckless-black border border-emerald-500/30 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-emerald-500 text-black font-black text-[10px] uppercase">
                  MASTER SUITE
                </span>
                <span className="text-white font-bold text-sm uppercase">
                  EXTRACT ALL 5 EXCEL SHEETS (COMPLETE SYSTEM DUMP)
                </span>
              </div>
              <p className="text-reckless-muted text-xs">
                Downloads Customers, Orders, Money Flows, Inventory Matrix, and Coupons in separate formatted spreadsheets.
              </p>
            </div>
            <button
              onClick={() => handleExport('all')}
              className="px-5 py-3 bg-emerald-400 hover:bg-emerald-300 text-black font-display font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-all flex-shrink-0 active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>DOWNLOAD ALL SHEETS</span>
            </button>
          </div>

          {/* Individual Extraction Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 1. Customers Sheet */}
            <div className="border border-white/10 p-4 bg-reckless-black/60 hover:border-white/30 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-white font-bold uppercase text-sm">
                    <Users className="w-4 h-4 text-reckless-acid" /> 1. CUSTOMERS SHEET
                  </span>
                  <span className="px-2 py-0.5 bg-white/10 text-reckless-offwhite text-[10px]">
                    {uniqueCustomersCount} RECORDS
                  </span>
                </div>
                <p className="text-reckless-muted text-[11px] leading-relaxed">
                  Names, primary & backup phones, email, delivery addresses, governorates, lifetime order count, total spent, VIP status & verification tags.
                </p>
              </div>
              <button
                onClick={() => handleExport('customers')}
                className="w-full streetwear-btn-outline py-2.5 text-xs flex items-center justify-center gap-2 hover:bg-white hover:text-black"
              >
                <Download className="w-3.5 h-3.5" />
                <span>EXTRACT CUSTOMERS (.CSV / EXCEL)</span>
              </button>
            </div>

            {/* 2. Orders Sheet */}
            <div className="border border-white/10 p-4 bg-reckless-black/60 hover:border-white/30 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-white font-bold uppercase text-sm">
                    <Package className="w-4 h-4 text-reckless-accent" /> 2. ORDERS MASTER SHEET
                  </span>
                  <span className="px-2 py-0.5 bg-white/10 text-reckless-offwhite text-[10px]">
                    {totalOrdersCount} ORDERS
                  </span>
                </div>
                <p className="text-reckless-muted text-[11px] leading-relaxed">
                  Full order records, tracking IDs, items breakdown, sizes, subtotals, applied promo codes, shipping fees, courier notes & delivery statuses.
                </p>
              </div>
              <button
                onClick={() => handleExport('orders')}
                className="w-full streetwear-btn-outline py-2.5 text-xs flex items-center justify-center gap-2 hover:bg-white hover:text-black"
              >
                <Download className="w-3.5 h-3.5" />
                <span>EXTRACT ORDERS (.CSV / EXCEL)</span>
              </button>
            </div>

            {/* 3. Money Flows & Cash Ledger */}
            <div className="border border-white/10 p-4 bg-reckless-black/60 hover:border-white/30 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-white font-bold uppercase text-sm">
                    <DollarSign className="w-4 h-4 text-emerald-400" /> 3. MONEY FLOWS & COD LEDGER
                  </span>
                  <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                    {totalCollectedCOD.toLocaleString()} EGP NET
                  </span>
                </div>
                <p className="text-reckless-muted text-[11px] leading-relaxed">
                  Financial transaction logs, gross merchandise value, absorbed promotional discounts, shipping revenue, and courier in-transit pipeline.
                </p>
              </div>
              <button
                onClick={() => handleExport('money')}
                className="w-full streetwear-btn-outline py-2.5 text-xs flex items-center justify-center gap-2 hover:bg-white hover:text-black"
              >
                <Download className="w-3.5 h-3.5" />
                <span>EXTRACT MONEY FLOWS (.CSV / EXCEL)</span>
              </button>
            </div>

            {/* 4. Product Inventory & SKU Matrix */}
            <div className="border border-white/10 p-4 bg-reckless-black/60 hover:border-white/30 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-white font-bold uppercase text-sm">
                    <Boxes className="w-4 h-4 text-amber-400" /> 4. INVENTORY & SKU MATRIX
                  </span>
                  <span className="px-2 py-0.5 bg-white/10 text-reckless-offwhite text-[10px]">
                    {totalVariantsCount} SKUS
                  </span>
                </div>
                <p className="text-reckless-muted text-[11px] leading-relaxed">
                  Full product catalog, active drops, colorways, sizes, SKU barcodes, on-hand warehouse quantities, discount % and stock asset valuation.
                </p>
              </div>
              <button
                onClick={() => handleExport('inventory')}
                className="w-full streetwear-btn-outline py-2.5 text-xs flex items-center justify-center gap-2 hover:bg-white hover:text-black"
              >
                <Download className="w-3.5 h-3.5" />
                <span>EXTRACT INVENTORY (.CSV / EXCEL)</span>
              </button>
            </div>

            {/* 5. Coupons & Promo ROI (Full width on bottom) */}
            <div className="md:col-span-2 border border-white/10 p-4 bg-reckless-black/60 hover:border-white/30 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-reckless-acid" />
                  <span className="text-white font-bold uppercase text-sm">5. PROMO COUPONS & MARKETING ROI</span>
                  <span className="px-2 py-0.5 bg-white/10 text-reckless-offwhite text-[10px]">
                    {coupons.length} PROMO CODES
                  </span>
                </div>
                <p className="text-reckless-muted text-[11px]">
                  Discount rules, usage limits, total discounts absorbed, and total attributed sales revenue generated by each code.
                </p>
              </div>
              <button
                onClick={() => handleExport('coupons')}
                className="streetwear-btn-outline py-2.5 px-6 text-xs flex items-center gap-2 hover:bg-white hover:text-black flex-shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>EXTRACT COUPONS (.CSV / EXCEL)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 px-6 border-t border-white/10 bg-reckless-black flex items-center justify-between font-mono text-[11px] text-reckless-muted">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-reckless-acid" />
            <span>Files exported with UTF-8 BOM encoding for full Microsoft Excel, Arabic character & formula compatibility.</span>
          </div>
          <button onClick={onClose} className="hover:text-white uppercase font-bold">
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};
