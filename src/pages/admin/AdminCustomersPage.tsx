import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useOrders } from '../../context/OrderContext';
import { Users, Search, Phone, MapPin, Package } from 'lucide-react';

interface AdminCustomersPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AdminCustomersPage: React.FC<AdminCustomersPageProps> = ({ onNavigate }) => {
  const { orders } = useOrders();
  const [searchTerm, setSearchTerm] = useState('');

  // Extract unique customer records from registered orders & accounts
  const customersMap: { [key: string]: any } = {};

  orders.forEach((o) => {
    const key = o.customerPhone;
    if (!customersMap[key]) {
      customersMap[key] = {
        name: o.customerName,
        phone: o.customerPhone,
        email: o.customerEmail || 'N/A',
        governorate: o.shippingAddress.governorate,
        city: o.shippingAddress.city,
        firstOrderDate: o.createdAt,
        totalOrders: 0,
        totalSpent: 0,
        completedOrders: 0,
      };
    }
    customersMap[key].totalOrders += 1;
    if (o.orderStatus !== 'Cancelled') {
      customersMap[key].totalSpent += o.total;
    }
    if (o.orderStatus === 'Delivered') {
      customersMap[key].completedOrders += 1;
    }
  });

  const customerList = Object.values(customersMap).filter((c: any) => {
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      return (
        c.name.toLowerCase().includes(term) ||
        c.phone.includes(term) ||
        c.governorate.toLowerCase().includes(term)
      );
    }
    return true;
  });

  return (
    <AdminLayout
      currentPage="admin-customers"
      onNavigate={onNavigate}
      title="CUSTOMER DIRECTORY & CRM"
      subtitle={`TOTAL ${customerList.length} VERIFIED STREETWEAR BUYERS`}
    >
      <div className="space-y-6">
        {/* Search */}
        <div className="bg-reckless-card border border-white/10 p-5 font-mono text-xs">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="SEARCH CUSTOMERS BY NAME, PHONE, OR GOVERNORATE..."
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
                  <th className="p-3.5">DELIVERY SUCCESS</th>
                  <th className="p-3.5 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {customerList.map((c: any) => (
                  <tr key={c.phone} className="hover:bg-white/5 transition-colors">
                    <td className="p-3.5">
                      <span className="font-display font-bold text-sm text-white block uppercase">
                        {c.name}
                      </span>
                      <span className="text-[10px] text-reckless-muted">{c.email}</span>
                    </td>
                    <td className="p-3.5 font-bold text-reckless-acid">
                      <a href={`tel:${c.phone}`} className="hover:underline">
                        {c.phone}
                      </a>
                    </td>
                    <td className="p-3.5 text-reckless-offwhite">
                      {c.governorate}, {c.city}
                    </td>
                    <td className="p-3.5 font-bold text-white">{c.totalOrders} orders</td>
                    <td className="p-3.5 font-bold text-white">{c.totalSpent.toLocaleString()} EGP</td>
                    <td className="p-3.5">
                      <span className="stamp-badge border-reckless-acid/40 text-reckless-acid bg-black text-[10px]">
                        {c.completedOrders} / {c.totalOrders} DELIVERED
                      </span>
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => onNavigate('admin-orders')}
                        className="px-3 py-1 bg-white text-black font-bold uppercase text-[10px]"
                      >
                        VIEW ORDERS
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
