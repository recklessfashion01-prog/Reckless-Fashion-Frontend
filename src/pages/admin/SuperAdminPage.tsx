import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { adminService } from '../../services/adminService';
import { AdminUser, AuditLog, SystemSettings, AdminRole } from '../../types/admin';
import { useStore } from '../../context/StoreContext';
import { ShieldCheck, Users, Settings, FileText, Plus, Edit2, Lock, Save, Check } from 'lucide-react';

interface SuperAdminPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const SuperAdminPage: React.FC<SuperAdminPageProps> = ({ onNavigate }) => {
  const { showToast } = useStore();

  const [activeTab, setActiveTab] = useState<'admins' | 'settings' | 'audit'>('admins');
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [settings, setSettings] = useState<SystemSettings | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

  // Admin creation modal
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminPhone, setNewAdminPhone] = useState('');
  const [newAdminRole, setNewAdminRole] = useState<AdminRole>('Fulfillment Agent');

  const fetchData = async () => {
    const [adms, stgs, logs] = await Promise.all([
      adminService.getAdminUsers(),
      adminService.getSettings(),
      adminService.getAuditLogs(),
    ]);
    setAdmins(adms);
    setSettings(stgs);
    setAuditLogs(logs);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    await adminService.saveSettings(settings);
    await adminService.recordAuditLog({
      adminId: 'adm-01',
      adminName: 'Ziad (Super Admin)',
      adminRole: 'Super Admin',
      action: 'UPDATE_SYSTEM_SETTINGS',
      targetEntity: 'Settings',
      targetId: 'global',
      details: `Updated free shipping threshold (${settings.freeShippingThreshold} EGP) and announcement copy.`,
    });
    showToast('Settings Saved', 'System configurations updated across entire platform.', 'success');
    fetchData();
  };

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminName.trim() || !newAdminEmail.trim()) return;

    const newAdm: AdminUser = {
      id: `adm-${Date.now()}`,
      name: newAdminName.trim(),
      email: newAdminEmail.trim(),
      phone: newAdminPhone.trim(),
      role: newAdminRole,
      isActive: true,
      createdAt: new Date().toISOString().split('T')[0],
      lastLogin: 'Never',
      permissions: ['manage_orders', 'call_customers'],
    };

    setAdmins((prev) => [newAdm, ...prev]);
    await adminService.recordAuditLog({
      adminId: 'adm-01',
      adminName: 'Ziad (Super Admin)',
      adminRole: 'Super Admin',
      action: 'CREATE_ADMIN_USER',
      targetEntity: 'User',
      targetId: newAdm.id,
      details: `Created new admin officer: ${newAdm.name} (${newAdm.role})`,
    });

    showToast('Admin Created', `Invited ${newAdm.name} as ${newAdm.role}`, 'success');
    setAdminModalOpen(false);
    setNewAdminName('');
    setNewAdminEmail('');
    setNewAdminPhone('');
  };

  return (
    <AdminLayout
      currentPage="admin-super"
      onNavigate={onNavigate}
      title="SUPER ADMIN GOVERNANCE & AUDIT"
      subtitle="MANAGE ADMIN PRIVILEGES, SYSTEM SETTINGS & AUDIT TRAIL"
    >
      <div className="space-y-6 font-mono text-xs">
        {/* Navigation Tabs */}
        <div className="flex border-b border-white/10 gap-2 font-display text-sm uppercase tracking-wider">
          <button
            onClick={() => setActiveTab('admins')}
            className={`py-3 px-5 border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'admins' ? 'border-reckless-acid text-white font-bold bg-white/5' : 'border-transparent text-reckless-muted hover:text-white'
            }`}
          >
            <Users className="w-4 h-4 text-reckless-acid" />
            <span>ADMIN ROLES & PERMISSIONS ({admins.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`py-3 px-5 border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'settings' ? 'border-reckless-acid text-white font-bold bg-white/5' : 'border-transparent text-reckless-muted hover:text-white'
            }`}
          >
            <Settings className="w-4 h-4 text-reckless-acid" />
            <span>STORE ENGINE SETTINGS</span>
          </button>

          <button
            onClick={() => setActiveTab('audit')}
            className={`py-3 px-5 border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'audit' ? 'border-reckless-acid text-white font-bold bg-white/5' : 'border-transparent text-reckless-muted hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4 text-reckless-acid" />
            <span>SECURITY AUDIT LOGS ({auditLogs.length})</span>
          </button>
        </div>

        {/* TAB 1: ADMINS */}
        {activeTab === 'admins' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-reckless-card border border-white/10 p-5">
              <div>
                <span className="font-display font-bold text-sm uppercase text-white tracking-wider block">
                  STAFF ACCOUNTS & ROLES
                </span>
                <p className="text-reckless-muted text-[11px] mt-0.5">
                  Super Admins, Store Managers, and Fulfillment Dispatch Officers.
                </p>
              </div>

              <button
                onClick={() => setAdminModalOpen(true)}
                className="streetwear-btn-primary py-2.5 px-4 text-xs flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>CREATE ADMIN</span>
              </button>
            </div>

            <div className="bg-reckless-card border border-white/10 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-reckless-black border-b border-white/10 uppercase text-reckless-muted text-[11px]">
                  <tr>
                    <th className="p-3.5">ADMIN NAME</th>
                    <th className="p-3.5">EMAIL / CONTACT</th>
                    <th className="p-3.5">ROLE & PERMISSIONS</th>
                    <th className="p-3.5">LAST ACTIVITY</th>
                    <th className="p-3.5">STATUS</th>
                    <th className="p-3.5 text-right">ACTION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {admins.map((adm) => (
                    <tr key={adm.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-3.5">
                        <span className="font-display font-bold text-sm text-white block uppercase">
                          {adm.name}
                        </span>
                        <span className="text-[10px] text-reckless-muted">ID: {adm.id}</span>
                      </td>
                      <td className="p-3.5">
                        <span className="text-white block">{adm.email}</span>
                        <span className="text-reckless-acid text-[11px]">{adm.phone}</span>
                      </td>
                      <td className="p-3.5">
                        <span className="stamp-badge border-reckless-acid/50 text-reckless-acid text-[10px] bg-black uppercase">
                          {adm.role}
                        </span>
                        <span className="text-[10px] text-reckless-muted block mt-1">
                          {adm.permissions.join(' • ')}
                        </span>
                      </td>
                      <td className="p-3.5 text-reckless-muted">{adm.lastLogin}</td>
                      <td className="p-3.5">
                        <span className="stamp-badge border-white/20 text-white text-[10px]">
                          {adm.isActive ? 'ACTIVE' : 'DISABLED'}
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        <button className="px-2.5 py-1 border border-white/20 text-[10px] uppercase hover:border-white text-white">
                          MANAGE
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: STORE SETTINGS */}
        {activeTab === 'settings' && settings && (
          <form onSubmit={handleSaveSettings} className="bg-reckless-card border border-white/10 p-6 sm:p-8 space-y-6">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <span className="font-display font-bold text-base uppercase text-white tracking-wider">
                GLOBAL STORE POLICIES & FEES
              </span>
              <button
                type="submit"
                className="streetwear-btn-primary py-2.5 px-6 text-xs flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>SAVE SETTINGS</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">BRAND STORE NAME</label>
                <input
                  type="text"
                  value={settings.storeName}
                  onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none uppercase"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">TAGLINE</label>
                <input
                  type="text"
                  value={settings.tagline}
                  onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none uppercase"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">FREE SHIPPING THRESHOLD (EGP)</label>
                <input
                  type="number"
                  value={settings.freeShippingThreshold}
                  onChange={(e) => setSettings({ ...settings, freeShippingThreshold: Number(e.target.value) })}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">DEFAULT COD SHIPPING FEE (EGP)</label>
                <input
                  type="number"
                  value={settings.defaultShippingFee}
                  onChange={(e) => setSettings({ ...settings, defaultShippingFee: Number(e.target.value) })}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-reckless-muted uppercase">MARQUEE ANNOUNCEMENT TICKER COPY</label>
                <input
                  type="text"
                  value={settings.announcementText}
                  onChange={(e) => setSettings({ ...settings, announcementText: e.target.value })}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none uppercase"
                />
              </div>
            </div>
          </form>
        )}

        {/* TAB 3: AUDIT LOGS */}
        {activeTab === 'audit' && (
          <div className="space-y-4">
            <div className="bg-reckless-card border border-white/10 p-5 text-reckless-muted text-xs">
              Immutable audit ledger of administrative actions, stock matrix adjustments, call outcomes, and coupon generation.
            </div>

            <div className="space-y-3">
              {auditLogs.map((log) => (
                <div key={log.id} className="p-4 bg-reckless-card border border-white/10 space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="stamp-badge border-reckless-acid/40 text-reckless-acid font-bold">
                        {log.action}
                      </span>
                      <span className="text-white font-bold">{log.adminName}</span>
                      <span className="text-reckless-muted">({log.adminRole})</span>
                    </div>
                    <span className="text-[10px] text-reckless-muted">{log.timestamp} • IP: {log.ipAddress}</span>
                  </div>
                  <p className="text-reckless-offwhite text-[11px] leading-relaxed">
                    {log.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Create Admin Modal */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={() => setAdminModalOpen(false)} />
          <div className="relative bg-reckless-dark border border-white/20 text-reckless-offwhite max-w-md w-full p-6 sm:p-8 shadow-2xl animate-fade-in z-10 font-mono text-xs space-y-5">
            <h3 className="font-display font-bold text-lg uppercase text-white border-b border-white/10 pb-3">
              INVITE ADMIN OFFICER
            </h3>

            <form onSubmit={handleCreateAdmin} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">ADMIN FULL NAME</label>
                <input
                  type="text"
                  required
                  value={newAdminName}
                  onChange={(e) => setNewAdminName(e.target.value)}
                  placeholder="e.g. Alex Nabil"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none uppercase"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">WORK EMAIL</label>
                <input
                  type="email"
                  required
                  value={newAdminEmail}
                  onChange={(e) => setNewAdminEmail(e.target.value)}
                  placeholder="alex.ops@reckless.eg"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">PHONE NUMBER</label>
                <input
                  type="tel"
                  required
                  value={newAdminPhone}
                  onChange={(e) => setNewAdminPhone(e.target.value)}
                  placeholder="010XXXXXXXX"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">ROLE & PERMISSIONS</label>
                <select
                  value={newAdminRole}
                  onChange={(e) => setNewAdminRole(e.target.value as AdminRole)}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 uppercase text-white focus:outline-none"
                >
                  <option value="Super Admin">Super Admin (Full Platform Control)</option>
                  <option value="Store Manager">Store Manager (Products, Coupons, Reports)</option>
                  <option value="Fulfillment Agent">Fulfillment Agent (Orders, Customer Calls, Inventory)</option>
                  <option value="Support Specialist">Support Specialist (Call Confirmation, Reviews)</option>
                </select>
              </div>

              <div className="pt-2 flex gap-3">
                <button type="submit" className="flex-1 streetwear-btn-primary py-3">
                  GRANT ACCESS
                </button>
                <button type="button" onClick={() => setAdminModalOpen(false)} className="streetwear-btn-outline py-3 px-6">
                  CANCEL
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
