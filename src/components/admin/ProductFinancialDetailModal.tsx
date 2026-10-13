import React, { useState } from 'react';
import { Product, ProductVariant } from '../../types/product';
import { Order } from '../../types/order';
import { useInventory } from '../../context/InventoryContext';
import { useStore } from '../../context/StoreContext';
import {
  X,
  DollarSign,
  Boxes,
  TrendingUp,
  ShoppingBag,
  Edit3,
  Plus,
  Minus,
  AlertTriangle,
  CheckCircle2,
  Package,
  Layers,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

interface ProductFinancialDetailModalProps {
  product: Product | null;
  orders: Order[];
  isOpen: boolean;
  onClose: () => void;
  onEditProduct?: (product: Product) => void;
  onNavigate?: (page: string, params?: any) => void;
}

export const ProductFinancialDetailModal: React.FC<ProductFinancialDetailModalProps> = ({
  product,
  orders,
  isOpen,
  onClose,
  onEditProduct,
  onNavigate,
}) => {
  const { updateVariantStock } = useInventory();
  const { showToast } = useStore();

  const [isUpdatingStock, setIsUpdatingStock] = useState<string | null>(null);

  if (!isOpen || !product) return null;

  const unitPrice = product.salePrice || product.price;

  // 1. Stock & Inventory Calculations
  const totalStockUnits = product.variants.reduce((sum, v) => sum + v.stock, 0);
  const totalInventoryMonetaryValue = totalStockUnits * unitPrice;
  const outOfStockVariants = product.variants.filter((v) => v.stock === 0).length;
  const lowStockVariants = product.variants.filter((v) => v.stock > 0 && v.stock <= 4).length;

  // 2. Sales & Orders Performance
  const relevantOrders = orders.filter((o) =>
    o.items?.some((item) => item.productId === product.id)
  );

  let totalUnitsSold = 0;
  let totalRevenueSold = 0;

  relevantOrders.forEach((o) => {
    if (o.orderStatus === 'Cancelled') return;
    o.items
      .filter((item) => item.productId === product.id)
      .forEach((item) => {
        totalUnitsSold += item.quantity;
        totalRevenueSold += item.totalPrice || item.unitPrice * item.quantity;
      });
  });

  const totalLifetimeAssetValue = totalInventoryMonetaryValue + totalRevenueSold;

  const handleAdjustStock = async (variant: ProductVariant, delta: number) => {
    const newStock = Math.max(0, variant.stock + delta);
    setIsUpdatingStock(variant.id);
    try {
      await updateVariantStock(product.id, variant.id, newStock);
      showToast('Stock Updated', `${variant.sku} stock adjusted to ${newStock} units`, 'success');
    } catch {
      showToast('Update Failed', 'Could not update stock on server', 'error');
    } finally {
      setIsUpdatingStock(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Dialog */}
      <div className="relative bg-reckless-dark border border-white/20 text-reckless-offwhite max-w-4xl w-full p-6 sm:p-8 shadow-2xl animate-fade-in z-10 max-h-[92vh] overflow-y-auto space-y-6">
        {/* Modal Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-black border border-white/20 overflow-hidden shrink-0">
              <img
                src={product.images[0] || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=400&q=80'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-reckless-acid uppercase tracking-wider">
                  {product.category} /// {product.collection}
                </span>
                <span
                  className={`stamp-badge text-[9px] ${
                    product.isActive
                      ? 'border-emerald-500 text-emerald-400'
                      : 'border-red-500 text-red-400'
                  }`}
                >
                  {product.isActive ? 'ACTIVE IN STORE' : 'INACTIVE'}
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl uppercase text-white mt-0.5">
                {product.name}
              </h3>
              <p className="font-mono text-xs text-reckless-muted">
                BASE PRICE: <span className="text-white font-bold">{product.price} EGP</span>
                {product.salePrice && product.salePrice < product.price && (
                  <span className="ml-2 text-reckless-acid font-bold">
                    SALE: {product.salePrice} EGP (-{Math.round(((product.price - product.salePrice) / product.price) * 100)}%)
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {onEditProduct && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEditProduct(product);
                }}
                className="px-3 py-1.5 bg-white/10 hover:bg-white text-white hover:text-black font-mono text-xs uppercase flex items-center gap-1.5 transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>EDIT PIECE</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-reckless-muted hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Financial KPI Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          {/* Card 1: Warehouse Stock Money Value */}
          <div className="bg-reckless-card border border-reckless-acid/40 p-4 space-y-1">
            <span className="text-reckless-muted uppercase flex items-center gap-1 text-[11px]">
              <DollarSign className="w-3.5 h-3.5 text-reckless-acid" /> INVENTORY VALUE (IN STOCK)
            </span>
            <span className="font-bebas text-3xl text-reckless-acid font-bold block">
              {totalInventoryMonetaryValue.toLocaleString()}{' '}
              <span className="text-sm font-normal text-white">EGP</span>
            </span>
            <span className="text-[10px] text-reckless-muted block">
              {totalStockUnits} units @ {unitPrice} EGP
            </span>
          </div>

          {/* Card 2: Total Sales Revenue */}
          <div className="bg-reckless-card border border-white/10 p-4 space-y-1">
            <span className="text-reckless-muted uppercase flex items-center gap-1 text-[11px]">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> TOTAL SALES REVENUE
            </span>
            <span className="font-bebas text-3xl text-white font-bold block">
              {totalRevenueSold.toLocaleString()}{' '}
              <span className="text-sm font-normal text-emerald-400">EGP</span>
            </span>
            <span className="text-[10px] text-reckless-muted block">
              {totalUnitsSold} units sold in {relevantOrders.length} orders
            </span>
          </div>

          {/* Card 3: Total Warehouse Units */}
          <div className="bg-reckless-card border border-white/10 p-4 space-y-1">
            <span className="text-reckless-muted uppercase flex items-center gap-1 text-[11px]">
              <Boxes className="w-3.5 h-3.5 text-white" /> TOTAL STOCK UNITS
            </span>
            <span className="font-bebas text-3xl text-white font-bold block">
              {totalStockUnits}{' '}
              <span className="text-sm font-normal text-reckless-muted">PCS</span>
            </span>
            <span className="text-[10px] text-reckless-muted block">
              {outOfStockVariants > 0 ? (
                <span className="text-red-400">{outOfStockVariants} OOS variants</span>
              ) : lowStockVariants > 0 ? (
                <span className="text-amber-400">{lowStockVariants} low stock</span>
              ) : (
                <span className="text-emerald-400">All variants healthy</span>
              )}
            </span>
          </div>

          {/* Card 4: Total Lifetime Asset Turnover */}
          <div className="bg-reckless-card border border-white/10 p-4 space-y-1">
            <span className="text-reckless-muted uppercase flex items-center gap-1 text-[11px]">
              <Layers className="w-3.5 h-3.5 text-amber-400" /> LIFETIME ASSET POTENTIAL
            </span>
            <span className="font-bebas text-3xl text-white font-bold block">
              {totalLifetimeAssetValue.toLocaleString()}{' '}
              <span className="text-sm font-normal text-amber-400">EGP</span>
            </span>
            <span className="text-[10px] text-reckless-muted block">
              Inventory value + Realized sales
            </span>
          </div>
        </div>

        {/* Variant-by-Variant Money Breakdown Table */}
        <div className="space-y-3 p-4 bg-reckless-black border border-white/10 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div>
              <span className="font-bold text-white uppercase text-sm flex items-center gap-2">
                <Boxes className="w-4 h-4 text-reckless-acid" />
                VARIANT MONEY & INVENTORY BREAKDOWN
              </span>
              <p className="text-[11px] text-reckless-muted mt-0.5">
                Every Color × Size variation with stock units and total monetary valuation.
              </p>
            </div>
            <span className="stamp-badge border-white/20 text-white text-[10px]">
              {product.variants.length} SKUs TOTAL
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-reckless-card border-b border-white/10 uppercase text-reckless-muted text-[10px]">
                <tr>
                  <th className="p-2.5">COLORWAY</th>
                  <th className="p-2.5">SIZE</th>
                  <th className="p-2.5">SKU CODE</th>
                  <th className="p-2.5 text-center">UNITS IN STOCK</th>
                  <th className="p-2.5 text-right">UNIT PRICE</th>
                  <th className="p-2.5 text-right">TOTAL MONEY VALUE</th>
                  <th className="p-2.5 text-center">STATUS</th>
                  <th className="p-2.5 text-right">QUICK ADJUST</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {product.variants.map((v) => {
                  const variantMoney = v.stock * unitPrice;
                  const isUpdating = isUpdatingStock === v.id;

                  return (
                    <tr key={v.id} className="hover:bg-white/5 transition-colors">
                      {/* Color */}
                      <td className="p-2.5">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3 h-3 rounded-full border border-white/30 shrink-0"
                            style={{ backgroundColor: v.colorHex }}
                          />
                          <span className="text-white font-bold truncate max-w-[120px]">{v.color}</span>
                        </div>
                      </td>

                      {/* Size */}
                      <td className="p-2.5">
                        <span className="px-2 py-0.5 bg-white/10 border border-white/20 text-white font-display text-xs font-bold">
                          {v.size}
                        </span>
                      </td>

                      {/* SKU */}
                      <td className="p-2.5 text-reckless-muted text-[11px]">{v.sku}</td>

                      {/* Units */}
                      <td className="p-2.5 text-center">
                        <span
                          className={`font-mono font-bold text-sm ${
                            v.stock === 0
                              ? 'text-red-400'
                              : v.stock <= 4
                              ? 'text-amber-400'
                              : 'text-white'
                          }`}
                        >
                          {v.stock}
                        </span>{' '}
                        <span className="text-[10px] text-reckless-muted">PCS</span>
                      </td>

                      {/* Unit Price */}
                      <td className="p-2.5 text-right text-reckless-muted">
                        {unitPrice} EGP
                      </td>

                      {/* Total Money Value */}
                      <td className="p-2.5 text-right font-bold text-reckless-acid text-sm">
                        {variantMoney.toLocaleString()} EGP
                      </td>

                      {/* Status */}
                      <td className="p-2.5 text-center">
                        {v.stock === 0 ? (
                          <span className="px-1.5 py-0.5 bg-red-950 text-red-400 border border-red-800 text-[9px] uppercase font-bold">
                            OUT OF STOCK
                          </span>
                        ) : v.stock <= 4 ? (
                          <span className="px-1.5 py-0.5 bg-amber-950 text-amber-300 border border-amber-800 text-[9px] uppercase font-bold">
                            LOW STOCK
                          </span>
                        ) : (
                          <span className="px-1.5 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-800 text-[9px] uppercase font-bold">
                            HEALTHY
                          </span>
                        )}
                      </td>

                      {/* Quick Adjust */}
                      <td className="p-2.5 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            disabled={v.stock <= 0 || isUpdating}
                            onClick={() => handleAdjustStock(v, -1)}
                            className="p-1 bg-white/10 hover:bg-white text-white hover:text-black border border-white/20 disabled:opacity-30 transition-colors"
                            title="Decrease by 1"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            disabled={isUpdating}
                            onClick={() => handleAdjustStock(v, 1)}
                            className="p-1 bg-white/10 hover:bg-white text-white hover:text-black border border-white/20 disabled:opacity-30 transition-colors"
                            title="Increase by 1"
                          >
                            <Plus className="w-3 h-3" />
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

        {/* Sales Performance & Orders Containing This Product */}
        <div className="space-y-3 p-4 bg-reckless-black border border-white/10 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div>
              <span className="font-bold text-white uppercase text-sm flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-emerald-400" />
                CUSTOMER ORDER SALES HISTORY
              </span>
              <p className="text-[11px] text-reckless-muted mt-0.5">
                Orders that include this product, units bought, and customer totals.
              </p>
            </div>
            <span className="text-reckless-acid font-bold">
              {relevantOrders.length} ORDERS
            </span>
          </div>

          {relevantOrders.length === 0 ? (
            <div className="py-6 text-center text-reckless-muted italic">
              No orders have been placed for this piece yet.
            </div>
          ) : (
            <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
              {relevantOrders.map((ord) => {
                const boughtItems = ord.items.filter((i) => i.productId === product.id);
                const orderSubtotal = boughtItems.reduce(
                  (sum, i) => sum + (i.totalPrice || i.unitPrice * i.quantity),
                  0
                );

                return (
                  <div
                    key={ord.id}
                    className="p-3 bg-reckless-card border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white uppercase">#{ord.id}</span>
                        <span className="text-reckless-muted">•</span>
                        <span className="text-reckless-offwhite">{ord.customerName}</span>
                        <span className="text-reckless-muted text-[10px]">
                          ({ord.shippingAddress?.governorate || 'Cairo'})
                        </span>
                      </div>
                      <div className="text-[11px] text-reckless-muted mt-1 flex flex-wrap gap-2">
                        {boughtItems.map((item, idx) => (
                          <span
                            key={idx}
                            className="bg-black/60 border border-white/15 px-2 py-0.5 text-white"
                          >
                            {item.quantity}x {item.color} / {item.size} ({item.unitPrice} EGP)
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 self-end sm:self-center">
                      <div className="text-right">
                        <span className="font-bold text-white text-sm block">
                          {orderSubtotal.toLocaleString()} EGP
                        </span>
                        <span className="stamp-badge border-white/20 text-[9px] text-reckless-offwhite">
                          {ord.orderStatus}
                        </span>
                      </div>

                      {onNavigate && (
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onNavigate('admin-order-detail', { orderId: ord.id });
                          }}
                          className="px-2.5 py-1 bg-white/10 hover:bg-white text-white hover:text-black font-mono text-[10px] uppercase font-bold transition-colors"
                        >
                          VIEW
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex justify-between items-center pt-2 border-t border-white/10">
          {onNavigate ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('product-detail', { slug: product.slug });
              }}
              className="font-mono text-xs text-reckless-acid hover:underline flex items-center gap-1.5"
            >
              <span>PREVIEW IN STOREFRONT</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={onClose}
            className="streetwear-btn-outline py-2.5 px-6 text-xs font-mono"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};
