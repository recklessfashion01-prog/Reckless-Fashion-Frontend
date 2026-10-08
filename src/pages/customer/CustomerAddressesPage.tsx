import React, { useState } from 'react';
import { CustomerNav } from '../../components/customer/CustomerNav';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { authService } from '../../services/authService';
import { UserAddress } from '../../types/customer';
import { MapPin, Plus, Trash2, Edit2, Check, X } from 'lucide-react';
import { ALL_GOVERNORATE_NAMES, getDistrictsForGovernorate } from '../../data/egyptLocations';

interface CustomerAddressesPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const CustomerAddressesPage: React.FC<CustomerAddressesPageProps> = ({ onNavigate }) => {
  const { user, updateProfile } = useAuth();
  const { showToast } = useStore();

  const [addresses, setAddresses] = useState<UserAddress[]>(user?.addresses || []);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<UserAddress | null>(null);

  const [title, setTitle] = useState('Home');
  const [fullName, setFullName] = useState(user?.name || '');
  const [phoneNumber, setPhoneNumber] = useState(user?.phone || '');
  const [governorate, setGovernorate] = useState('Cairo');
  const [city, setCity] = useState(getDistrictsForGovernorate('Cairo')[0] || 'New Cairo / Tagamoa (1st, 3rd, 5th Settlement, Beit El Watan)');
  const [fullAddress, setFullAddress] = useState('');
  const [apartmentFloor, setApartmentFloor] = useState('');
  const [isDefault, setIsDefault] = useState(false);

  const governorates = ALL_GOVERNORATE_NAMES;
  const availableDistricts = getDistrictsForGovernorate(governorate);

  const handleGovernorateChange = (newGov: string) => {
    setGovernorate(newGov);
    const districts = getDistrictsForGovernorate(newGov);
    if (districts.length > 0) {
      setCity(districts[0]);
    }
  };

  const handleOpenModal = (addr?: UserAddress) => {
    if (addr) {
      setEditingAddress(addr);
      setTitle(addr.title);
      setFullName(addr.fullName);
      setPhoneNumber(addr.phoneNumber);
      setGovernorate(addr.governorate);
      setCity(addr.city);
      setFullAddress(addr.fullAddress);
      setApartmentFloor(addr.apartmentFloor);
      setIsDefault(addr.isDefault);
    } else {
      setEditingAddress(null);
      setTitle('Home');
      setFullName(user?.name || '');
      setPhoneNumber(user?.phone || '');
      setGovernorate('Cairo');
      setCity(getDistrictsForGovernorate('Cairo')[0] || 'New Cairo / Tagamoa');
      setFullAddress('');
      setApartmentFloor('');
      setIsDefault(addresses.length === 0);
    }
    setModalOpen(true);
  };

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    const newAddr: UserAddress = {
      id: editingAddress?.id || `addr-${Date.now()}`,
      title,
      fullName,
      phoneNumber,
      governorate,
      city,
      fullAddress,
      apartmentFloor,
      isDefault,
    };

    const updated = await authService.saveAddress(newAddr);
    setAddresses(updated);
    showToast('Address Saved', `Shipping address "${title}" saved.`, 'success');
    setModalOpen(false);
  };

  const handleDeleteAddress = async (id: string) => {
    const updated = await authService.deleteAddress(id);
    setAddresses(updated);
    showToast('Address Deleted', 'Shipping address removed.', 'info');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-reckless-muted uppercase mb-1">
            <button onClick={() => onNavigate('home')} className="hover:text-white">HOME</button>
            <span>/</span>
            <button onClick={() => onNavigate('customer-dashboard')} className="hover:text-white">ACCOUNT</button>
            <span>/</span>
            <span className="text-white">SAVED ADDRESSES</span>
          </div>
          <h1 className="font-bebas text-4xl sm:text-5xl uppercase text-white font-extrabold tracking-wider leading-none">
            SAVED DELIVERY LOCATIONS ({addresses.length})
          </h1>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="streetwear-btn-primary py-3 px-6 text-xs flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>ADD NEW ADDRESS</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3">
          <CustomerNav currentPage="customer-addresses" onNavigate={onNavigate} />
        </div>

        <div className="lg:col-span-9 space-y-6">
          {addresses.length === 0 ? (
            <div className="p-12 border border-white/10 bg-reckless-card text-center font-mono text-xs text-reckless-muted space-y-4">
              <MapPin className="w-8 h-8 text-reckless-acid mx-auto" />
              <p>You haven't saved any addresses yet. Add one for instant 1-click checkout.</p>
              <button
                onClick={() => handleOpenModal()}
                className="streetwear-btn-primary py-2.5 px-6 text-xs"
              >
                ADD FIRST ADDRESS
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  className={`p-6 bg-reckless-card border space-y-4 font-mono text-xs relative ${
                    addr.isDefault ? 'border-reckless-acid' : 'border-white/10'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-sm uppercase text-white">
                        {addr.title}
                      </span>
                      {addr.isDefault && (
                        <span className="stamp-badge border-reckless-acid text-reckless-acid text-[9px] bg-black">
                          DEFAULT
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenModal(addr)}
                        className="p-1 text-reckless-muted hover:text-white"
                        title="Edit Address"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteAddress(addr.id)}
                        className="p-1 text-reckless-muted hover:text-red-400"
                        title="Delete Address"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1 text-reckless-muted leading-relaxed">
                    <span className="text-white font-bold block">{addr.fullName}</span>
                    <span>{addr.phoneNumber}</span>
                    <p className="text-reckless-offwhite pt-1">
                      {addr.governorate} — {addr.city}
                    </p>
                    <p>{addr.fullAddress}</p>
                    {addr.apartmentFloor && <p>{addr.apartmentFloor}</p>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Address Form Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
          <div className="relative bg-reckless-dark border border-white/20 text-reckless-offwhite max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-fade-in z-10 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="font-display font-bold text-lg uppercase text-white">
                {editingAddress ? 'EDIT SHIPPING ADDRESS' : 'NEW SHIPPING ADDRESS'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="p-1 text-reckless-muted hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAddress} className="space-y-4 font-mono text-xs">
              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">ADDRESS LABEL</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Home, Studio, Zamalek Office"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">FULL RECIPIENT NAME</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-white uppercase"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">PHONE NUMBER</label>
                <input
                  type="tel"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-reckless-muted uppercase">GOVERNORATE</label>
                  <select
                    value={governorate}
                    onChange={(e) => handleGovernorateChange(e.target.value)}
                    className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 uppercase text-white focus:outline-none cursor-pointer"
                  >
                    {governorates.map((g) => (
                      <option key={g} value={g} className="bg-reckless-dark text-white">{g}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-reckless-muted uppercase">CITY / DISTRICT / AREA</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none cursor-pointer truncate"
                  >
                    {availableDistricts.map((d) => (
                      <option key={d} value={d} className="bg-reckless-dark text-white">{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">FULL STREET ADDRESS</label>
                <input
                  type="text"
                  required
                  value={fullAddress}
                  onChange={(e) => setFullAddress(e.target.value)}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">APARTMENT / FLOOR</label>
                <input
                  type="text"
                  value={apartmentFloor}
                  onChange={(e) => setApartmentFloor(e.target.value)}
                  placeholder="e.g. Apt 4, 3rd Floor"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer pt-2">
                <input
                  type="checkbox"
                  checked={isDefault}
                  onChange={(e) => setIsDefault(e.target.checked)}
                  className="w-4 h-4 bg-black text-white rounded-none"
                />
                <span>SET AS DEFAULT SHIPPING ADDRESS</span>
              </label>

              <div className="pt-2 flex gap-3">
                <button type="submit" className="flex-1 streetwear-btn-primary py-3">
                  SAVE ADDRESS
                </button>
                <button type="button" onClick={() => setModalOpen(false)} className="streetwear-btn-outline py-3 px-6">
                  CANCEL
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
