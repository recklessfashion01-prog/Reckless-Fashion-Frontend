import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useOrders } from '../../context/OrderContext';
import { Users, Search, Phone, MapPin, Package, ShieldCheck, Edit2, AlertTriangle, CheckCircle2, MessageSquare, FileSpreadsheet, Download } from 'lucide-react';
import { AdminVerifyCustomerModal } from '../../components/admin/AdminVerifyCustomerModal';
import { exportCustomersToExcel } from '../../utils/excelExporter';

interface AdminCustomersPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AdminCustomersPage: React.FC<AdminCustomersPageProps> = ({ onNavigate }) => {
  const { orders } = useOrders();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<any | null>(null);
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);

  // Extract unique customer records from registered orders & accounts
  const customersMap: { [key: string]: any } = {};

  orders.forEach((o) => {
    const key = o.customerPhone;
    if (!customersMap[key]) {
      const hasFailed = o.orderStatus === 'Cancelled' || o.orderStatus === 'Failed Delivery';
      const isVerified = o.internalNotes?.some(
        (n) => n.includes('verified & updated by Admin') || n.includes('Contact information updated')
      );

      customersMap[key] = {
        name: o.customerName,
        phone: o.customerPhone,
        secondaryPhone: o.shippingAddress.secondaryPhone || '',
        email: o.customerEmail || 'N/A',
        governorate: o.shippingAddress.governorate,
        city: o.shippingAddress.city,
        fullAddress: o.shippingAddress.fullAddress,
        apartmentFloor: o.shippingAddress.apartmentFloor || '',
        firstOrderDate: o.createdAt,
        totalOrders: 0,
        totalSpent: 0,
        completedOrders: 0,
        failedOrders: 0,
        hasFailedDelivery: hasFailed,
        isVerifiedByAdmin: isVerified,
      };
    }

    customersMap[key].totalOrders += 1;
    if (o.orderStatus !== 'Cancelled') {
      customersMap[key].totalSpent += o.total;
    }
    if (o.orderStatus === 'Delivered') {
      customersMap[key].completedOrders += 1;
    }
    if (o.orderStatus === 'Cancelled' || o.orderStatus === 'Failed Delivery') {
      customersMap[key].failedOrders += 1;
      customersMap[key].hasFailedDelivery = true;
    }
    if (o.internalNotes?.some((n) => n.includes('verified & updated by Admin') || n.includes('Contact information updated'))) {
      customersMap[key].isVerifiedByAdmin = true;
    }
  });

  const customerList = Object.values(customersMap).filter((c: any) => {
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      return (
        c.name.toLowerCase().includes(term) ||
        c.phone.includes(term) ||
        c.governorate.toLowerCase().includes(term) ||
        c.city.toLowerCase().includes(term) ||
        c.email.toLowerCase().includes(term)
      );
    }
    return true;
  });

  const handleOpenVerifyModal = (customer: any) => {
    setSelectedCustomer(customer);
    setVerifyModalOpen(true);
  };

  return (
    <AdminLayout
      currentPage="admin-customers"
      onNavigate={onNavigate}
      title="CUSTOMER DIRECTORY & CRM"
      subtitle={`TOTAL ${customerList.length} REGISTERED STREETWEAR BUYERS`}
      actions={
        <button
          onClick={() => exportCustomersToExcel(orders)}
          className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-mono font-bold text-xs uppercase flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
        >
          <FileSpreadsheet className="w-3.5 h-3.5" />
          <span>EXPORT CUSTOMERS EXCEL</span>
        </button>
      }
    >
      <div className="space-y-6">
        {/* Search */}
        <div className="bg-reckless-card border border-white/10 p-5 font-mono text-xs">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="SEARCH CUSTOMERS BY NAME, PHONE, CITY, OR GOVERNORATE..."
              className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none uppercase"
            />
            <Search className="w-4 h-4 text-reckless-muted absolute right-3 top-3" />
          </div>
        </div>

        {/* Customer Table */}
        <div className="bg-reckless-card border border-white/10 overflow-hidden font-mono text-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-reckless-black border-b border-white/10 uppercase text-reckless-muted text-[11px]">
                <tr>
                  <th className="p-3.5">CUSTOMER</th>
                  <th className="p-3.5">PHONE</th>
                  <th className="p-3.5">LOCATION</th>
                  <th className="p-3.5">ORDERS</th>
                  <th className="p-3.5">TOTAL SPENT (COD)</th>
                  <th className="p-3.5">DELIVERY / VERIFICATION STATUS</th>
                  <th className="p-3.5 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {customerList.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-reckless-muted">
                      No customer records match your search criteria.
                    </td>
                  </tr>
                ) : (
                  customerList.map((c: any) => (
                    <tr key={c.phone} className="hover:bg-white/5 transition-colors">
                      <td className="p-3.5">
                        <span className="font-display font-bold text-sm text-white block uppercase">
                          {c.name}
                        </span>
                        <span className="text-[10px] text-reckless-muted">{c.email}</span>
                      </td>
                      <td className="p-3.5">
                        <a href={`tel:${c.phone}`} className="font-bold text-reckless-acid hover:underline block">
                          {c.phone}
                        </a>
                        {c.secondaryPhone && (
                          <span className="text-[10px] text-reckless-muted block">
                            Alt: {c.secondaryPhone}
                          </span>
                        )}
                      </td>
                      <td className="p-3.5 text-reckless-offwhite">
                        <span className="font-bold text-white block">{c.governorate} — {c.city}</span>
                        <span className="text-[10px] text-reckless-muted block truncate max-w-[200px]" title={c.fullAddress}>
                          {c.fullAddress}
                        </span>
                      </td>
                      <td className="p-3.5 font-bold text-white whitespace-nowrap">
                        {c.totalOrders} orders
                      </td>
                      <td className="p-3.5 font-bold text-white whitespace-nowrap">
                        {c.totalSpent.toLocaleString()} EGP
                      </td>
                      <td className="p-3.5">
                        <div className="space-y-1">
                          {c.hasFailedDelivery && !c.isVerifiedByAdmin && (
                            <span className="stamp-badge border-red-500/40 text-red-400 bg-red-950/30 text-[10px] block w-fit">
                              ⚠️ DELIVERY ISSUE ({c.failedOrders} FAILED)
                            </span>
                          )}
                          {c.isVerifiedByAdmin && (
                            <span className="stamp-badge border-emerald-500/40 text-emerald-400 bg-emerald-950/30 text-[10px] block w-fit">
                              ✓ VERIFIED BY ADMIN
                            </span>
                          )}
                          {!c.hasFailedDelivery && !c.isVerifiedByAdmin && (
                            <span className="stamp-badge border-reckless-acid/40 text-reckless-acid bg-black text-[10px] block w-fit">
                              {c.completedOrders} / {c.totalOrders} DELIVERED
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-3.5 text-right whitespace-nowrap space-x-2">
                        <button
                          onClick={() => handleOpenVerifyModal(c)}
                          className="px-2.5 py-1 bg-reckless-acid text-black font-bold uppercase text-[10px] hover:bg-white transition-colors inline-flex items-center gap-1"
                          title="Verify & Update Customer Data"
                        >
                          <ShieldCheck className="w-3 h-3" />
                          <span>VERIFY / EDIT</span>
                        </button>

                        <button
                          onClick={() => onNavigate('admin-orders')}
                          className="px-2.5 py-1 bg-white text-black font-bold uppercase text-[10px] hover:bg-reckless-offwhite transition-colors"
                        >
                          ORDERS
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Admin Verify Customer Modal */}
      {verifyModalOpen && selectedCustomer && (
        <AdminVerifyCustomerModal
          customer={selectedCustomer}
          isOpen={verifyModalOpen}
          onClose={() => {
            setVerifyModalOpen(false);
            setSelectedCustomer(null);
          }}
          onSuccess={() => {
            setVerifyModalOpen(false);
            setSelectedCustomer(null);
          }}
        />
      )}
    </AdminLayout>
  );
};
