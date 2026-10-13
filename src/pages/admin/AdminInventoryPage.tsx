import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useInventory } from '../../context/InventoryContext';
import { useStore } from '../../context/StoreContext';
import { Boxes, Plus, Minus, Search, AlertTriangle, AlertCircle, CheckCircle2, Save, FileSpreadsheet, Download } from 'lucide-react';
import { exportInventoryToExcel } from '../../utils/excelExporter';

interface AdminInventoryPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AdminInventoryPage: React.FC<AdminInventoryPageProps> = ({ onNavigate }) => {
  const { products, updateVariantStock } = useInventory();
  const { showToast } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'out' | 'in'>('all');
  const [colorFilter, setColorFilter] = useState('all');
  const [sizeFilter, setSizeFilter] = useState('all');

  // Flatten all variants with product metadata
  const allVariants = products.flatMap((product) =>
    product.variants.map((v) => ({
      ...v,
      productId: product.id,
      productName: product.name,
      productCategory: product.category,
      productImage: product.images[0],
    }))
  );

  const filteredVariants = allVariants.filter((v) => {
    // Stock filter
    if (stockFilter === 'out' && v.stock > 0) return false;
    if (stockFilter === 'low' && (v.stock === 0 || v.stock > 4)) return false;
    if (stockFilter === 'in' && v.stock === 0) return false;

    // Size filter
    if (sizeFilter !== 'all' && v.size !== sizeFilter) return false;

    // Color filter
    if (colorFilter !== 'all' && !v.color.toLowerCase().includes(colorFilter.toLowerCase())) return false;

    // Search
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      return (
        v.productName.toLowerCase().includes(term) ||
        v.sku.toLowerCase().includes(term) ||
        v.color.toLowerCase().includes(term)
      );
    }

    return true;
  });

  const totalStockUnits = allVariants.reduce((s, v) => s + v.stock, 0);
  const outOfStockCount = allVariants.filter((v) => v.stock === 0).length;
  const lowStockCount = allVariants.filter((v) => v.stock > 0 && v.stock <= 4).length;

  const handleStockAdjust = async (productId: string, variantId: string, sku: string, newStock: number) => {
    const val = Math.max(0, newStock);
    await updateVariantStock(productId, variantId, val);
    showToast('Stock Adjusted', `Set ${sku} stock to ${val} units`, 'success');
  };

  return (
    <AdminLayout
      currentPage="admin-inventory"
      onNavigate={onNavigate}
      title="INVENTORY & VARIANT MATRIX RADAR"
      subtitle={`TRACKING ${allVariants.length} UNIQUE SKU COMBINATIONS ACROSS ${products.length} PRODUCTS`}
      actions={
        <button
          onClick={() => exportInventoryToExcel(products)}
          className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-mono font-bold text-xs uppercase flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
        >
          <FileSpreadsheet className="w-3.5 h-3.5" />
          <span>EXPORT INVENTORY EXCEL</span>
        </button>
      }
    >
      <div className="space-y-6">
        {/* KPI Counter Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
          <div className="bg-reckless-card border border-white/10 p-5 space-y-1">
            <span className="text-reckless-muted uppercase flex items-center gap-1.5">
              <Boxes className="w-3.5 h-3.5 text-white" /> TOTAL WAREHOUSE UNITS
            </span>
            <span className="font-bebas text-3xl sm:text-4xl text-white font-bold block">
              {totalStockUnits.toLocaleString()}
            </span>
          </div>

          <div
            onClick={() => setStockFilter('low')}
            className={`p-5 space-y-1 cursor-pointer transition-all border ${
              stockFilter === 'low' ? 'border-reckless-orange bg-amber-950/40' : 'bg-reckless-card border-white/10 hover:border-white/30'
            }`}
          >
            <span className="text-reckless-orange uppercase flex items-center gap-1.5 font-bold">
              <AlertTriangle className="w-3.5 h-3.5" /> LOW STOCK (1–4 UNITS)
            </span>
            <span className="font-bebas text-3xl sm:text-4xl text-reckless-orange font-bold block">
              {lowStockCount} VARIANTS
            </span>
          </div>

          <div
            onClick={() => setStockFilter('out')}
            className={`p-5 space-y-1 cursor-pointer transition-all border ${
              stockFilter === 'out' ? 'border-reckless-red bg-red-950/40' : 'bg-reckless-card border-white/10 hover:border-white/30'
            }`}
          >
            <span className="text-reckless-red uppercase flex items-center gap-1.5 font-bold">
              <AlertCircle className="w-3.5 h-3.5" /> OUT OF STOCK (0 UNITS)
            </span>
            <span className="font-bebas text-3xl sm:text-4xl text-reckless-red font-bold block">
              {outOfStockCount} VARIANTS
            </span>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="bg-reckless-card border border-white/10 p-5 space-y-4 font-mono text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-2 relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="SEARCH BY PRODUCT NAME, SKU OR COLOR..."
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none uppercase"
              />
              <Search className="w-4 h-4 text-reckless-muted absolute right-3 top-3" />
            </div>

            <div>
              <select
                value={sizeFilter}
                onChange={(e) => setSizeFilter(e.target.value)}
                className="w-full bg-reckless-black border border-white/20 px-3 py-2.5 uppercase text-white focus:outline-none"
              >
                <option value="all">ALL SIZES</option>
                <option value="S">SIZE S</option>
                <option value="M">SIZE M</option>
                <option value="L">SIZE L</option>
                <option value="XL">SIZE XL</option>
                <option value="XXL">SIZE XXL</option>
              </select>
            </div>

            <div>
              <select
                value={stockFilter}
                onChange={(e) => setStockFilter(e.target.value as any)}
                className="w-full bg-reckless-black border border-white/20 px-3 py-2.5 uppercase text-white focus:outline-none"
              >
                <option value="all">ALL STOCK STATES</option>
                <option value="low">LOW STOCK ONLY</option>
                <option value="out">OUT OF STOCK ONLY</option>
                <option value="in">IN STOCK ONLY</option>
              </select>
            </div>
          </div>
        </div>

        {/* Master Variant Matrix Table */}
        <div className="bg-reckless-card border border-white/10 overflow-hidden font-mono text-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-reckless-black border-b border-white/10 uppercase text-reckless-muted text-[11px]">
                <tr>
                  <th className="p-3.5">PRODUCT GARMENT</th>
                  <th className="p-3.5">COLOR</th>
                  <th className="p-3.5">SIZE</th>
                  <th className="p-3.5">SKU CODE</th>
                  <th className="p-3.5">INVENTORY STATUS</th>
                  <th className="p-3.5">CURRENT STOCK</th>
                  <th className="p-3.5 text-right">QUICK ADJUST</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredVariants.map((v) => {
                  const isOOS = v.stock === 0;
                  const isLow = v.stock > 0 && v.stock <= 4;

                  return (
                    <tr key={v.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-12 bg-black border border-white/10 shrink-0 overflow-hidden">
                            <img src={v.productImage} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <span className="font-display font-bold text-xs uppercase text-white block truncate max-w-[200px]">
                              {v.productName}
                            </span>
                            <span className="text-[10px] text-reckless-muted">{v.productCategory}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3 h-3 rounded-full border border-white/30 shrink-0"
                            style={{ backgroundColor: v.colorHex }}
                          />
                          <span className="text-white font-bold">{v.color}</span>
                        </div>
                      </td>
                      <td className="p-3.5 font-display font-bold text-sm text-white">{v.size}</td>
                      <td className="p-3.5 text-reckless-muted text-[11px] font-mono">{v.sku}</td>
                      <td className="p-3.5 whitespace-nowrap">
                        {isOOS ? (
                          <span className="stamp-badge border-red-800 text-red-400 bg-red-950/60 text-[10px]">
                            OUT OF STOCK (0)
                          </span>
                        ) : isLow ? (
                          <span className="stamp-badge border-amber-800 text-amber-300 bg-amber-950/60 text-[10px] animate-pulse">
                            LOW STOCK ({v.stock})
                          </span>
                        ) : (
                          <span className="stamp-badge border-reckless-acid/40 text-reckless-acid bg-black text-[10px]">
                            HEALTHY ({v.stock})
                          </span>
                        )}
                      </td>
                      <td className="p-3.5 font-bold text-white text-sm">{v.stock} units</td>
                      <td className="p-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center border border-white/20 bg-black">
                          <button
                            onClick={() => handleStockAdjust(v.productId, v.id, v.sku, v.stock - 1)}
                            disabled={v.stock <= 0}
                            className="p-1.5 text-reckless-muted hover:text-white disabled:opacity-30"
                            title="Decrement stock by 1"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 font-bold text-white text-xs">{v.stock}</span>
                          <button
                            onClick={() => handleStockAdjust(v.productId, v.id, v.sku, v.stock + 1)}
                            className="p-1.5 text-reckless-muted hover:text-white"
                            title="Increment stock by 1"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleStockAdjust(v.productId, v.id, v.sku, v.stock + 10)}
                            className="px-2 py-1 text-[10px] bg-white/10 hover:bg-white/20 text-reckless-acid font-bold border-l border-white/20"
                            title="Bulk add +10 units"
                          >
                            +10
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
