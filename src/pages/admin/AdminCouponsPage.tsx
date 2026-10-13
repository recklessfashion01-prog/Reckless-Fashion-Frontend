import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Coupon } from '../../types/coupon';
import { adminService } from '../../services/adminService';
import { useStore } from '../../context/StoreContext';
import { useOrders } from '../../context/OrderContext';
import { CouponFormModal } from '../../components/admin/CouponFormModal';
import { Plus, Tag, Trash2, Edit2, CheckCircle2, FileSpreadsheet, Download } from 'lucide-react';
import { exportCouponsToExcel } from '../../utils/excelExporter';

interface AdminCouponsPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AdminCouponsPage: React.FC<AdminCouponsPageProps> = ({ onNavigate }) => {
  const { showToast } = useStore();
  const { orders } = useOrders();
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);

  const fetchCoupons = async () => {
    const data = await adminService.getCoupons();
    setCoupons(data);
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleToggleActive = async (c: Coupon) => {
    const updated = { ...c, isActive: !c.isActive };
    await adminService.saveCoupon(updated);
    showToast('Updated', `Coupon ${c.code} is now ${updated.isActive ? 'ACTIVE' : 'INACTIVE'}`, 'info');
    fetchCoupons();
  };

  const handleDelete = async (id: string, code: string) => {
    if (window.confirm(`Delete coupon code ${code}?`)) {
      await adminService.deleteCoupon(id);
      showToast('Deleted', `Coupon ${code} removed.`, 'info');
      fetchCoupons();
    }
  };

  return (
    <AdminLayout
      currentPage="admin-coupons"
      onNavigate={onNavigate}
      title="COUPONS & PROMOTIONAL DISCOUNTS"
      subtitle={`ACTIVE PROMOTIONS & CART REDEMPTIONS`}
      actions={
        <div className="flex items-center gap-2">
          <button
            onClick={() => exportCouponsToExcel(coupons, orders)}
            className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-mono font-bold text-xs uppercase flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>EXPORT COUPONS EXCEL</span>
          </button>
          <button
            onClick={() => {
              setEditingCoupon(null);
              setModalOpen(true);
            }}
            className="streetwear-btn-primary py-2.5 px-4 text-xs flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>NEW PROMO CODE</span>
          </button>
        </div>
      }
    >
      <div className="bg-reckless-card border border-white/10 overflow-hidden font-mono text-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-reckless-black border-b border-white/10 uppercase text-reckless-muted text-[11px]">
              <tr>
                <th className="p-3.5">PROMO CODE</th>
                <th className="p-3.5">DISCOUNT</th>
                <th className="p-3.5">MIN ORDER</th>
                <th className="p-3.5">USAGE / LIMIT</th>
                <th className="p-3.5">SCOPE / EXPIRY</th>
                <th className="p-3.5">STATUS</th>
                <th className="p-3.5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {coupons.map((c) => (
                <tr key={c.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-reckless-acid" />
                      <span className="font-bold text-white uppercase text-sm">{c.code}</span>
                    </div>
                    <span className="text-[10px] text-reckless-muted mt-0.5 block">{c.description}</span>
                  </td>
                  <td className="p-3.5 font-bold text-white">
                    {c.discountType === 'percentage' ? `${c.discountValue}% OFF` : `${c.discountValue} EGP OFF`}
                  </td>
                  <td className="p-3.5 text-reckless-muted">{c.minOrderAmount} EGP</td>
                  <td className="p-3.5">
                    <span className="text-white font-bold">{c.currentUsageCount}</span>
                    <span className="text-reckless-muted"> / {c.maxUsageLimit} used</span>
                  </td>
                  <td className="p-3.5">
                    <span className="text-white block uppercase">{c.firstOrderOnly ? 'FIRST ORDER ONLY' : c.scope.replace('_', ' ')}</span>
                    <span className="text-[10px] text-reckless-muted">{c.expirationDate}</span>
                  </td>
                  <td className="p-3.5">
                    <button
                      onClick={() => handleToggleActive(c)}
                      className={`stamp-badge text-[10px] ${
                        c.isActive ? 'border-reckless-acid text-reckless-acid bg-black' : 'border-white/20 text-reckless-muted'
                      }`}
                    >
                      {c.isActive ? 'ACTIVE' : 'DISABLED'}
                    </button>
                  </td>
                  <td className="p-3.5 text-right space-x-2">
                    <button
                      onClick={() => {
                        setEditingCoupon(c);
                        setModalOpen(true);
                      }}
                      className="p-1.5 border border-white/20 hover:border-white text-white"
                      title="Edit Coupon"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(c.id, c.code)}
                      className="p-1.5 border border-red-900/40 text-red-400 hover:bg-red-950"
                      title="Delete Coupon"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <CouponFormModal
        coupon={editingCoupon}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={() => {
          setModalOpen(false);
          fetchCoupons();
        }}
      />
    </AdminLayout>
  );
};
