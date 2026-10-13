import React, { useState } from 'react';
import { CustomerNav } from '../../components/customer/CustomerNav';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { User, Mail, Phone, Lock, Save, Sparkles } from 'lucide-react';
import { ProductSize } from '../../types/product';
import { ImageUploader } from '../../components/common/ImageUploader';

interface CustomerProfilePageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const CustomerProfilePage: React.FC<CustomerProfilePageProps> = ({ onNavigate }) => {
  const { user, updateProfile } = useAuth();
  const { showToast } = useStore();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [topSize, setTopSize] = useState<ProductSize>(user?.savedSizes?.tops || 'L');
  const [bottomSize, setBottomSize] = useState<ProductSize>(user?.savedSizes?.bottoms || 'L');
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateProfile({
        name,
        email,
        phone,
        avatar,
        savedSizes: {
          tops: topSize,
          bottoms: bottomSize,
        },
      });
      showToast('Profile Updated', 'Your personal information was saved successfully.', 'success');
    } catch (err) {
      showToast('Error', 'Failed to update profile.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-white/10 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-reckless-muted uppercase mb-1">
          <button onClick={() => onNavigate('home')} className="hover:text-white">HOME</button>
          <span>/</span>
          <button onClick={() => onNavigate('customer-dashboard')} className="hover:text-white">ACCOUNT</button>
          <span>/</span>
          <span className="text-white">PROFILE</span>
        </div>
        <h1 className="font-bebas text-4xl sm:text-5xl uppercase text-white font-extrabold tracking-wider leading-none">
          PERSONAL PROFILE & SIZING
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3">
          <CustomerNav currentPage="customer-profile" onNavigate={onNavigate} />
        </div>

        <div className="lg:col-span-9 space-y-6">
          <form onSubmit={handleSubmit} className="bg-reckless-card border border-white/10 p-6 sm:p-8 space-y-6 font-mono text-xs">
            <h3 className="font-display font-bold text-base uppercase text-white tracking-wider border-b border-white/10 pb-3">
              MEMBER INFORMATION
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <ImageUploader
                  label="PROFILE AVATAR PHOTO"
                  folder="avatars"
                  multiple={false}
                  value={avatar}
                  onChange={(val) => setAvatar(typeof val === 'string' ? val : val[0] || '')}
                  helpText="Upload a profile picture from your device (saved to wwwroot/uploads/avatars/)."
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-reckless-muted uppercase">FULL NAME</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white uppercase"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">PRIMARY PHONE (FOR COD CALLS)</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">EMAIL ADDRESS</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white"
                />
              </div>
            </div>

            {/* Saved Sizing Preferences */}
            <div className="pt-4 border-t border-white/10 space-y-4">
              <div>
                <span className="font-display font-bold text-sm uppercase text-white tracking-wider block">
                  DEFAULT SIZING PREFERENCES
                </span>
                <p className="text-reckless-muted text-[11px] mt-0.5">
                  Pre-selects your size on drop releases and lookbooks.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-reckless-muted uppercase">TOPS / HOODIES / TEES SIZE</label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {(['S', 'M', 'L', 'XL', 'XXL'] as ProductSize[]).map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setTopSize(s)}
                        className={`py-2 text-xs font-display font-bold border transition-all ${
                          topSize === s ? 'border-white bg-white text-black' : 'border-white/20 text-reckless-muted'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-reckless-muted uppercase">BOTTOMS / CARGOS SIZE</label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {(['S', 'M', 'L', 'XL', 'XXL'] as ProductSize[]).map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setBottomSize(s)}
                        className={`py-2 text-xs font-display font-bold border transition-all ${
                          bottomSize === s ? 'border-white bg-white text-black' : 'border-white/20 text-reckless-muted'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <button
                type="submit"
                disabled={isSaving}
                className="streetwear-btn-primary py-3.5 px-8 text-xs flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>{isSaving ? 'SAVING CHANGES...' : 'SAVE PROFILE'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
