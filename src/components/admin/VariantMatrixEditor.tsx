import React, { useState } from 'react';
import { Product, ProductVariant } from '../../types/product';
import { Plus, Minus, AlertCircle, CheckCircle2, Save } from 'lucide-react';
import { useInventory } from '../../context/InventoryContext';
import { useStore } from '../../context/StoreContext';

interface VariantMatrixEditorProps {
  product: Product;
  onClose?: () => void;
}

export const VariantMatrixEditor: React.FC<VariantMatrixEditorProps> = ({ product, onClose }) => {
  const { updateVariantStock } = useInventory();
  const { showToast } = useStore();

  const [localStocks, setLocalStocks] = useState<{ [variantId: string]: number }>(() => {
    const initial: { [key: string]: number } = {};
    product.variants.forEach((v) => {
      initial[v.id] = v.stock;
    });
    return initial;
  });

  const handleStockChange = (variantId: string, value: number) => {
    const safeVal = Math.max(0, value);
    setLocalStocks((prev) => ({ ...prev, [variantId]: safeVal }));
  };

  const handleSaveVariant = async (variant: ProductVariant) => {
    const newStock = localStocks[variant.id] ?? variant.stock;
    await updateVariantStock(product.id, variant.id, newStock);
    showToast('Stock Updated', `Updated ${variant.sku} stock to ${newStock}`, 'success');
  };

  const handleSaveAll = async () => {
    for (const v of product.variants) {
      const newStock = localStocks[v.id] ?? v.stock;
      if (newStock !== v.stock) {
        await updateVariantStock(product.id, v.id, newStock);
      }
    }
    showToast('All Variants Saved', `Updated variant matrix for ${product.name}`, 'success');
  };

  return (
    <div className="bg-reckless-dark border border-white/10 p-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <span className="font-mono text-xs text-reckless-acid uppercase tracking-wider block">
            VARIANT INVENTORY MATRIX
          </span>
          <h3 className="font-display font-bold text-base uppercase text-white">
            {product.name}
          </h3>
        </div>

        <button
          onClick={handleSaveAll}
          className="streetwear-btn-primary py-2 px-4 text-xs flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Save className="w-3.5 h-3.5" />
          SAVE ALL CHANGES
        </button>
      </div>

      {/* Matrix Table */}
      <div className="overflow-x-auto border border-white/10">
        <table className="w-full text-left font-mono text-xs">
          <thead className="bg-reckless-black border-b border-white/10 uppercase text-reckless-muted text-[11px]">
            <tr>
              <th className="p-3">COLOR</th>
              <th className="p-3">SIZE</th>
              <th className="p-3">SKU</th>
              <th className="p-3">STATUS</th>
              <th className="p-3">STOCK COUNT</th>
              <th className="p-3 text-right">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {product.variants.map((v) => {
              const currentVal = localStocks[v.id] ?? v.stock;
              const isOOS = currentVal === 0;
              const isLow = currentVal > 0 && currentVal <= 4;

              return (
                <tr key={v.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/30"
                        style={{ backgroundColor: v.colorHex }}
                      />
                      <span className="font-bold text-white">{v.color}</span>
                    </div>
                  </td>
                  <td className="p-3 font-display font-bold text-sm text-white">{v.size}</td>
                  <td className="p-3 text-reckless-muted font-mono text-[11px]">{v.sku}</td>
                  <td className="p-3">
                    {isOOS ? (
                      <span className="stamp-badge border-red-800 text-red-400 bg-red-950/50 text-[10px]">
                        OUT OF STOCK
                      </span>
                    ) : isLow ? (
                      <span className="stamp-badge border-amber-800 text-amber-300 bg-amber-950/50 text-[10px]">
                        LOW STOCK ({currentVal})
                      </span>
                    ) : (
                      <span className="stamp-badge border-reckless-acid/40 text-reckless-acid bg-black/60 text-[10px]">
                        IN STOCK
                      </span>
                    )}
                  </td>
                  <td className="p-3">
                    <div className="flex items-center border border-white/20 bg-black w-fit">
                      <button
                        onClick={() => handleStockChange(v.id, currentVal - 1)}
                        className="p-1.5 text-reckless-muted hover:text-white"
                        aria-label="Subtract unit"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <input
                        type="number"
                        min="0"
                        value={currentVal}
                        onChange={(e) => handleStockChange(v.id, parseInt(e.target.value) || 0)}
                        className="w-14 bg-transparent text-center font-bold text-white text-xs focus:outline-none"
                      />
                      <button
                        onClick={() => handleStockChange(v.id, currentVal + 1)}
                        className="p-1.5 text-reckless-muted hover:text-white"
                        aria-label="Add unit"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => handleSaveVariant(v)}
                      className="px-3 py-1.5 border border-white/20 text-xs font-mono text-reckless-offwhite hover:border-white hover:text-white transition-colors uppercase"
                    >
                      SAVE
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
