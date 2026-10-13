import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { adminService } from '../../services/adminService';
import { AdminUser, AuditLog, SystemSettings, AdminRole } from '../../types/admin';
import { useStore } from '../../context/StoreContext';
import {
  ShieldCheck,
  Users,
  Settings,
  FileText,
  Plus,
  Edit2,
  Lock,
  Save,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Trash2,
  AlertTriangle,
  RefreshCw,
  X,
  UserCheck,
  UserX,
  Mail
} from 'lucide-react';

interface SuperAdminPageProps {
  onNavigate: (page: string, params?: any) => void;
}

const ROLE_PERMISSIONS_MAP: Record<AdminRole, string[]> = {
  'Super Admin': ['all', 'manage_orders', 'manage_inventory', 'manage_products', 'manage_coupons', 'view_reports', 'call_customers', 'manage_admins', 'system_settings'],
  'Store Manager': ['manage_orders', 'manage_inventory', 'manage_products', 'manage_coupons', 'view_reports', 'call_customers'],
  'Fulfillment Agent': ['manage_orders', 'call_customers', 'manage_inventory'],
  'Support Specialist': ['call_customers', 'manage_orders', 'manage_reviews']
};

export const SuperAdminPage: React.FC<SuperAdminPageProps> = ({ onNavigate }) => {
  const { showToast } = useStore();

  const [activeTab, setActiveTab] = useState<'admins' | 'settings' | 'audit'>('admins');
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [settings, setSettings] = useState<SystemSettings | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Admin creation modal
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminPhone, setNewAdminPhone] = useState('');
  const [newAdminRole, setNewAdminRole] = useState<AdminRole>('Store Manager');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Manage / Edit modal
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<AdminUser | null>(null);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editRole, setEditRole] = useState<AdminRole>('Store Manager');
  const [editIsActive, setEditIsActive] = useState(true);
  const [editNewPassword, setEditNewPassword] = useState('');
  const [showEditPassword, setShowEditPassword] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  // Delete modal
  const [deleteModalAdmin, setDeleteModalAdmin] = useState<AdminUser | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [adms, stgs, logs] = await Promise.all([
        adminService.getAdminUsers(),
        adminService.getSettings(),
        adminService.getAuditLogs(),
      ]);
      setAdmins(adms);
      setSettings(stgs);
      setAuditLogs(logs);
    } catch (e: any) {
      showToast('Error', 'Failed to fetch admin governance data: ' + (e.message || ''), 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleGeneratePassword = () => {
    const chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%';
    let generated = '';
    for (let i = 0; i < 10; i++) {
      generated += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setNewAdminPassword(generated);
    setShowPassword(true);
  };

  const handleGenerateEditPassword = () => {
    const chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%';
    let generated = '';
    for (let i = 0; i < 10; i++) {
      generated += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setEditNewPassword(generated);
    setShowEditPassword(true);
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    try {
      await adminService.saveSettings(settings);
      await adminService.recordAuditLog({
        adminId: 'usr-superadmin',
        adminName: 'Ziad (Super Admin)',
        adminRole: 'Super Admin',
        action: 'UPDATE_SYSTEM_SETTINGS',
        targetEntity: 'Settings',
        targetId: 'global',
        details: `Updated free shipping threshold (${settings.freeShippingThreshold} EGP) and announcement copy.`,
      });
      showToast('Settings Saved', 'System configurations updated across entire platform.', 'success');
      fetchData();
    } catch (err: any) {
      showToast('Save Failed', err.message || 'Could not update system settings.', 'error');
    }
  };

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminName.trim() || !newAdminEmail.trim()) {
      showToast('Missing Fields', 'Please provide Admin name and email.', 'warning');
      return;
    }

    if (!newAdminPassword.trim() || newAdminPassword.trim().length < 6) {
      showToast('Invalid Password', 'Please specify a password with at least 6 characters.', 'warning');
      return;
    }

    setIsSubmitting(true);
    try {
      const perms = ROLE_PERMISSIONS_MAP[newAdminRole] || ['manage_orders', 'call_customers'];
      const created = await adminService.createAdminUser({
        name: newAdminName.trim(),
        email: newAdminEmail.trim(),
        phone: newAdminPhone.trim(),
        role: newAdminRole,
        password: newAdminPassword.trim(),
        permissions: perms,
      });

      showToast('Admin Officer Created', `Successfully created ${created.name} (${created.role}). Credentials & login password dispatched to ${created.email}!`, 'success');
      setAdminModalOpen(false);
      setNewAdminName('');
      setNewAdminEmail('');
      setNewAdminPhone('');
      setNewAdminPassword('');
      await fetchData();
    } catch (err: any) {
      showToast('Creation Failed', err.message || 'Could not create admin account in database.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenEdit = (adm: AdminUser) => {
    setEditingAdmin(adm);
    setEditName(adm.name);
    setEditPhone(adm.phone || '');
    setEditRole((adm.role as AdminRole) || 'Store Manager');
    setEditIsActive(adm.isActive);
    setEditNewPassword('');
    setShowEditPassword(false);
    setEditModalOpen(true);
  };

  const handleUpdateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAdmin) return;

    setIsUpdating(true);
    try {
      const perms = ROLE_PERMISSIONS_MAP[editRole] || editingAdmin.permissions;
      await adminService.updateAdminUser(editingAdmin.id, {
        name: editName.trim(),
        phone: editPhone.trim(),
        role: editRole,
        isActive: editIsActive,
        password: editNewPassword.trim() ? editNewPassword.trim() : undefined,
        permissions: perms,
      });

      showToast('Officer Updated', `Saved changes for ${editName} in database.`, 'success');
      setEditModalOpen(false);
      setEditingAdmin(null);
      await fetchData();
    } catch (err: any) {
      showToast('Update Failed', err.message || 'Could not update staff account.', 'error');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeleteAdmin = async () => {
    if (!deleteModalAdmin) return;
    setIsDeleting(true);
    try {
      await adminService.deleteAdminUser(deleteModalAdmin.id);
      showToast('Access Revoked', `Account ${deleteModalAdmin.name} (${deleteModalAdmin.email}) deleted.`, 'success');
      setDeleteModalAdmin(null);
      await fetchData();
    } catch (err: any) {
      showToast('Revoke Failed', err.message || 'Could not revoke admin account.', 'error');
    } finally {
      setIsDeleting(false);
    }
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
            <span>ADMIN ROLES & STAFF ({admins.length})</span>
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
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-reckless-card border border-white/10 p-5 gap-4">
              <div>
                <span className="font-display font-bold text-sm uppercase text-white tracking-wider block">
                  STAFF ACCOUNTS & ADMINISTRATIVE PRIVILEGES
                </span>
                <p className="text-reckless-muted text-[11px] mt-0.5">
                  Full control over Super Admins, Store Managers, Fulfillment Agents, and Support Specialists.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={fetchData}
                  className="px-3 py-2.5 border border-white/20 text-reckless-muted hover:text-white hover:border-white transition-colors flex items-center gap-1.5"
                  title="Reload staff from SQL Server"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>REFRESH</span>
                </button>
                <button
                  onClick={() => {
                    setNewAdminName('');
                    setNewAdminEmail('');
                    setNewAdminPhone('');
                    setNewAdminPassword('');
                    setNewAdminRole('Store Manager');
                    setAdminModalOpen(true);
                  }}
                  className="streetwear-btn-primary py-2.5 px-4 text-xs flex items-center gap-2 shadow-lg"
                >
                  <Plus className="w-4 h-4" />
                  <span>CREATE NEW ADMIN</span>
                </button>
              </div>
            </div>

            <div className="bg-reckless-card border border-white/10 overflow-x-auto">
              <table className="w-full text-left min-w-[700px]">
                <thead className="bg-reckless-black border-b border-white/10 uppercase text-reckless-muted text-[11px]">
                  <tr>
                    <th className="p-3.5">ADMIN OFFICER</th>
                    <th className="p-3.5">WORK CONTACT</th>
                    <th className="p-3.5">ROLE & PRIVILEGES</th>
                    <th className="p-3.5">LAST LOGIN</th>
                    <th className="p-3.5">STATUS</th>
                    <th className="p-3.5 text-right">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {admins.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-reckless-muted">
                        No admin accounts found in database.
                      </td>
                    </tr>
                  ) : (
                    admins.map((adm) => {
                      const admEmail = adm.email.toLowerCase();
                      const isMaster = admEmail === 'muhammadabbass771@gmail.com' || admEmail === 'ali.w.allam74@gmail.com' || admEmail === 'superadmin@reckless.eg';
                      return (
                        <tr key={adm.id} className="hover:bg-white/5 transition-colors">
                          <td className="p-3.5">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 bg-white/10 border border-white/20 flex items-center justify-center font-display font-bold text-reckless-acid">
                                {adm.name.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <span className="font-display font-bold text-sm text-white block uppercase">
                                  {adm.name}
                                </span>
                                <span className="text-[10px] text-reckless-muted">ID: {adm.id}</span>
                              </div>
                            </div>
                          </td>
                          <td className="p-3.5">
                            <span className="text-white block font-medium">{adm.email}</span>
                            <span className="text-reckless-acid text-[11px]">{adm.phone || 'No phone set'}</span>
                          </td>
                          <td className="p-3.5">
                            <span className="stamp-badge border-reckless-acid/50 text-reckless-acid text-[10px] bg-black uppercase">
                              {adm.role}
                            </span>
                            <span className="text-[10px] text-reckless-muted block mt-1">
                              {adm.permissions && adm.permissions.length > 0
                                ? adm.permissions.join(' • ')
                                : 'Default Staff Access'}
                            </span>
                          </td>
                          <td className="p-3.5 text-reckless-muted">{adm.lastLogin || 'Never'}</td>
                          <td className="p-3.5">
                            <span className={`stamp-badge text-[10px] ${adm.isActive ? 'border-reckless-acid/40 text-reckless-acid' : 'border-red-500/40 text-red-400'}`}>
                              {adm.isActive ? 'ACTIVE' : 'DISABLED'}
                            </span>
                          </td>
                          <td className="p-3.5 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => handleOpenEdit(adm)}
                                className="px-2.5 py-1 border border-white/20 text-[10px] uppercase hover:border-white text-white flex items-center gap-1"
                              >
                                <Edit2 className="w-3 h-3" />
                                <span>MANAGE</span>
                              </button>

                              {!isMaster && (
                                <button
                                  onClick={() => setDeleteModalAdmin(adm)}
                                  className="px-2 py-1 border border-red-500/30 text-[10px] uppercase hover:border-red-500 text-red-400 flex items-center gap-1"
                                  title="Revoke Admin Access"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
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
            <div className="flex justify-between items-center bg-reckless-card border border-white/10 p-4">
              <span className="text-reckless-muted text-xs">
                Immutable audit ledger of administrative actions, staff registrations, stock adjustments, call confirmations, and coupon edits.
              </span>
              <button
                onClick={fetchData}
                className="px-3 py-1.5 border border-white/20 text-reckless-muted hover:text-white flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>REFRESH LOGS</span>
              </button>
            </div>

            <div className="space-y-3">
              {auditLogs.length === 0 ? (
                <div className="p-8 bg-reckless-card border border-white/10 text-center text-reckless-muted">
                  No audit trail recorded yet.
                </div>
              ) : (
                auditLogs.map((log) => (
                  <div key={log.id} className="p-4 bg-reckless-card border border-white/10 space-y-2">
                    <div className="flex justify-between items-center flex-wrap gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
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
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* CREATE ADMIN MODAL */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={() => setAdminModalOpen(false)} />
          <div className="relative bg-reckless-dark border border-white/20 text-reckless-offwhite max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-fade-in z-10 font-mono text-xs space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div>
                <h3 className="font-display font-bold text-lg uppercase text-white">
                  CREATE NEW ADMIN OFFICER
                </h3>
                <p className="text-reckless-muted text-[11px] mt-0.5">
                  Saves directly to database & dispatches official credentials email.
                </p>
              </div>
              <button onClick={() => setAdminModalOpen(false)} className="text-reckless-muted hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-reckless-acid/10 border border-reckless-acid/30 p-2.5 rounded text-[11px] text-reckless-acid flex items-center gap-2">
              <Mail className="w-4 h-4 shrink-0" />
              <span>
                <strong>AUTOMATED EMAIL DISPATCH:</strong> An onboarding email containing the login link, assigned role, permissions, and assigned password will be dispatched immediately to the officer's email.
              </span>
            </div>

            <form onSubmit={handleCreateAdmin} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">ADMIN FULL NAME *</label>
                <input
                  type="text"
                  required
                  value={newAdminName}
                  onChange={(e) => setNewAdminName(e.target.value)}
                  placeholder="e.g. Alex Nabil"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none uppercase"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-reckless-muted uppercase">WORK EMAIL *</label>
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
                    value={newAdminPhone}
                    onChange={(e) => setNewAdminPhone(e.target.value)}
                    placeholder="010XXXXXXXX"
                    className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">STAFF ROLE *</label>
                <select
                  value={newAdminRole}
                  onChange={(e) => setNewAdminRole(e.target.value as AdminRole)}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 uppercase text-white focus:outline-none"
                >
                  <option value="Super Admin">Super Admin (Full Platform Control & Governance)</option>
                  <option value="Store Manager">Store Manager (Products, Inventory, Coupons, Reports)</option>
                  <option value="Fulfillment Agent">Fulfillment Agent (Orders, Customer Calls, Inventory)</option>
                  <option value="Support Specialist">Support Specialist (Call Confirmation, Reviews)</option>
                </select>
              </div>

              {/* Password Field */}
              <div className="space-y-1.5 bg-reckless-black border border-white/10 p-3.5">
                <div className="flex justify-between items-center">
                  <label className="text-reckless-muted uppercase flex items-center gap-1.5 font-bold text-white">
                    <Lock className="w-3.5 h-3.5 text-reckless-acid" />
                    <span>LOGIN PASSWORD *</span>
                  </label>
                  <button
                    type="button"
                    onClick={handleGeneratePassword}
                    className="text-[10px] text-reckless-acid hover:underline flex items-center gap-1 uppercase"
                  >
                    <KeyRound className="w-3 h-3" />
                    <span>AUTO-GENERATE</span>
                  </button>
                </div>
                <div className="relative mt-1">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={newAdminPassword}
                    onChange={(e) => setNewAdminPassword(e.target.value)}
                    placeholder="Min 6 characters (e.g. Admin#2026)"
                    className="w-full bg-reckless-card border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-reckless-acid pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-reckless-muted hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-[10px] text-reckless-muted mt-1">
                  The admin will use this password to sign into the RECKLESS console. It will be securely hashed with SHA-256 before saving in the database.
                </p>
              </div>

              {/* Permissions Preview */}
              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">ASSIGNED PRIVILEGES PREVIEW</label>
                <div className="p-3 bg-reckless-black border border-white/10 flex flex-wrap gap-1.5">
                  {(ROLE_PERMISSIONS_MAP[newAdminRole] || []).map((p) => (
                    <span key={p} className="stamp-badge border-white/20 text-reckless-offwhite text-[10px] bg-white/5">
                      ✓ {p.replace('_', ' ').toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 flex gap-3 border-t border-white/10">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 streetwear-btn-primary py-3 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>SAVING TO SQL SERVER...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>GRANT ACCESS & CREATE ADMIN</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setAdminModalOpen(false)}
                  className="streetwear-btn-outline py-3 px-6"
                >
                  CANCEL
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT ADMIN MODAL */}
      {editModalOpen && editingAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={() => setEditModalOpen(false)} />
          <div className="relative bg-reckless-dark border border-white/20 text-reckless-offwhite max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-fade-in z-10 font-mono text-xs space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div>
                <h3 className="font-display font-bold text-lg uppercase text-white">
                  MANAGE OFFICER: {editingAdmin.name}
                </h3>
                <span className="text-[11px] text-reckless-acid">{editingAdmin.email}</span>
              </div>
              <button onClick={() => setEditModalOpen(false)} className="text-reckless-muted hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateAdmin} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">FULL NAME</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none uppercase"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-reckless-muted uppercase">PHONE NUMBER</label>
                  <input
                    type="tel"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-reckless-muted uppercase">ACCOUNT STATUS</label>
                  <select
                    value={editIsActive ? 'active' : 'disabled'}
                    onChange={(e) => setEditIsActive(e.target.value === 'active')}
                    className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 uppercase text-white focus:outline-none"
                  >
                    <option value="active">Active (Access Allowed)</option>
                    <option value="disabled">Disabled (Blocked)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">ROLE</label>
                <select
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value as AdminRole)}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 uppercase text-white focus:outline-none"
                >
                  <option value="Super Admin">Super Admin</option>
                  <option value="Store Manager">Store Manager</option>
                  <option value="Fulfillment Agent">Fulfillment Agent</option>
                  <option value="Support Specialist">Support Specialist</option>
                </select>
              </div>

              {/* Optional Reset Password */}
              <div className="space-y-1.5 bg-reckless-black border border-white/10 p-3.5">
                <div className="flex justify-between items-center">
                  <label className="text-reckless-muted uppercase flex items-center gap-1.5 font-bold text-white">
                    <Lock className="w-3.5 h-3.5 text-reckless-acid" />
                    <span>RESET PASSWORD (LEAVE BLANK TO KEEP CURRENT)</span>
                  </label>
                  <button
                    type="button"
                    onClick={handleGenerateEditPassword}
                    className="text-[10px] text-reckless-acid hover:underline flex items-center gap-1 uppercase"
                  >
                    <KeyRound className="w-3 h-3" />
                    <span>GENERATE NEW</span>
                  </button>
                </div>
                <div className="relative mt-1">
                  <input
                    type={showEditPassword ? 'text' : 'password'}
                    value={editNewPassword}
                    onChange={(e) => setEditNewPassword(e.target.value)}
                    placeholder="Enter new password to change"
                    className="w-full bg-reckless-card border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-reckless-acid pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowEditPassword(!showEditPassword)}
                    className="absolute right-3 top-2.5 text-reckless-muted hover:text-white"
                  >
                    {showEditPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-3 flex gap-3 border-t border-white/10">
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="flex-1 streetwear-btn-primary py-3 flex items-center justify-center gap-2"
                >
                  {isUpdating ? 'UPDATING...' : 'SAVE CHANGES'}
                </button>
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="streetwear-btn-outline py-3 px-6"
                >
                  CANCEL
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteModalAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={() => setDeleteModalAdmin(null)} />
          <div className="relative bg-reckless-dark border border-red-500/30 text-reckless-offwhite max-w-md w-full p-6 sm:p-8 shadow-2xl animate-fade-in z-10 font-mono text-xs space-y-4">
            <div className="flex items-center gap-3 text-reckless-red">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="font-display font-bold text-lg uppercase text-white">
                REVOKE ADMIN ACCESS
              </h3>
            </div>
            <p className="text-reckless-muted leading-relaxed">
              Are you sure you want to permanently delete the admin account for{' '}
              <strong className="text-white">{deleteModalAdmin.name}</strong> ({deleteModalAdmin.email})? They will immediately lose all access to the administrative console.
            </p>
            <div className="pt-3 flex gap-3">
              <button
                onClick={handleDeleteAdmin}
                disabled={isDeleting}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 uppercase tracking-wider transition-colors"
              >
                {isDeleting ? 'DELETING...' : 'CONFIRM REVOCATION'}
              </button>
              <button
                onClick={() => setDeleteModalAdmin(null)}
                className="streetwear-btn-outline py-3 px-6"
              >
                CANCEL
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
