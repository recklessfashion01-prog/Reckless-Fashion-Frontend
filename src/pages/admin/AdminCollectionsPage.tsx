import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Collection } from '../../types/product';
import { productService } from '../../services/productService';
import { adminService } from '../../services/adminService';
import { useStore } from '../../context/StoreContext';
import { useInventory } from '../../context/InventoryContext';
import { ImageUploader } from '../../components/common/ImageUploader';
import { Plus, Edit2, Flame, ExternalLink, X } from 'lucide-react';

interface AdminCollectionsPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AdminCollectionsPage: React.FC<AdminCollectionsPageProps> = ({ onNavigate }) => {
  const { showToast } = useStore();
  const { refreshCollections: refreshGlobalCollections, refreshProducts } = useInventory();
  const [collections, setCollections] = useState<Collection[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState<Collection | null>(null);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [bannerImage, setBannerImage] = useState('');
  const [releaseDate, setReleaseDate] = useState('2026-09-01');
  const [isActive, setIsActive] = useState(true);

  const fetchCollections = async () => {
    const data = await productService.getCollections();
    setCollections(data);
    refreshGlobalCollections();
  };

  useEffect(() => {
    fetchCollections();
  }, []);

  const handleOpenModal = (col?: Collection) => {
    if (col) {
      setEditingCollection(col);
      setName(col.name);
      setSlug(col.slug);
      setTagline(col.tagline);
      setDescription(col.description);
      setBannerImage(col.bannerImage);
      setReleaseDate(col.releaseDate);
      setIsActive(col.isActive);
    } else {
      setEditingCollection(null);
      setName('');
      setSlug('');
      setTagline('');
      setDescription('');
      setBannerImage('https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=80');
      setReleaseDate(new Date().toISOString().split('T')[0]);
      setIsActive(true);
    }
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Collection = {
      id: editingCollection?.id || `col-${Date.now()}`,
      name: name.trim().toUpperCase(),
      slug: slug.trim() || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      tagline: tagline.trim(),
      description: description.trim(),
      bannerImage,
      heroImage: bannerImage,
      releaseDate,
      isActive,
      itemCount: editingCollection?.itemCount || 0,
    };

    await adminService.saveCollection(payload);
    showToast('Collection Saved', `Drop ${payload.name} updated.`, 'success');
    setModalOpen(false);
    fetchCollections();
  };

  return (
    <AdminLayout
      currentPage="admin-collections"
      onNavigate={onNavigate}
      title="COLLECTIONS & DROP LAUNCHPAD"
      subtitle={`MANAGING ${collections.length} SEASONAL CAPSULES & DROPS`}
      actions={
        <button
          onClick={() => handleOpenModal()}
          className="streetwear-btn-primary py-2.5 px-4 text-xs flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>NEW DROP CAPSULE</span>
        </button>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
        {collections.map((col) => (
          <div
            key={col.id}
            className="bg-reckless-card border border-white/10 p-6 space-y-4 relative overflow-hidden flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="aspect-[21/9] bg-black border border-white/10 overflow-hidden relative">
                <img src={col.bannerImage} alt="" className="w-full h-full object-cover" />
                <div className="absolute top-2 left-2 stamp-badge border-reckless-acid text-reckless-acid bg-black">
                  {col.tagline}
                </div>
              </div>

              <div>
                <h3 className="font-bebas text-2xl uppercase text-white tracking-wider">
                  {col.name}
                </h3>
                <p className="text-reckless-muted text-xs leading-relaxed mt-1">
                  {col.description}
                </p>
              </div>

              <div className="flex justify-between items-center text-[11px] text-reckless-muted pt-2 border-t border-white/5">
                <span>Release Date: <strong className="text-white">{col.releaseDate}</strong></span>
                <span>Piece Count: <strong className="text-reckless-acid">{col.itemCount} items</strong></span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-between items-center">
              <button
                onClick={() => onNavigate('collection-detail', { slug: col.slug })}
                className="text-xs text-reckless-acid hover:underline flex items-center gap-1 uppercase"
              >
                <span>VIEW DROP STOREFRONT</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => handleOpenModal(col)}
                className="px-3 py-1.5 border border-white/20 hover:border-white text-white uppercase text-xs"
              >
                EDIT DROP
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Collection Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
          <div className="relative bg-reckless-dark border border-white/20 text-reckless-offwhite max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-fade-in z-10 max-h-[90vh] overflow-y-auto space-y-6 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="font-display font-bold text-lg uppercase text-white">
                {editingCollection ? 'EDIT COLLECTION' : 'CREATE NEW DROP'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="p-1 text-reckless-muted hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">COLLECTION NAME</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (!editingCollection) setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
                  }}
                  placeholder="e.g. DROP 03 — RESISTANCE"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 uppercase font-bold text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">TAGLINE</label>
                <input
                  type="text"
                  required
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="e.g. NO LIMITS. NO REGRETS."
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none uppercase"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">DESCRIPTION</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-reckless-black border border-white/20 p-3 text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <ImageUploader
                  label="HERO / BANNER COVER PHOTO"
                  folder="collections"
                  multiple={false}
                  value={bannerImage}
                  onChange={(val) => setBannerImage(typeof val === 'string' ? val : val[0] || '')}
                  helpText="Upload drop hero/banner from your device (saved to wwwroot/uploads/collections/)."
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">DROP RELEASE DATE</label>
                <input
                  type="date"
                  value={releaseDate}
                  onChange={(e) => setReleaseDate(e.target.value)}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button type="submit" className="flex-1 streetwear-btn-primary py-3">
                  SAVE DROP
                </button>
                <button type="button" onClick={() => setModalOpen(false)} className="streetwear-btn-outline py-3 px-6">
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
