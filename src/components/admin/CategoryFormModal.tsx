import React, { useState } from 'react';
import { X, FolderTree } from 'lucide-react';
import { Category } from '../../types/product';
import { adminService } from '../../services/adminService';
import { useStore } from '../../context/StoreContext';
import { useInventory } from '../../context/InventoryContext';
import { ImageUploader } from '../common/ImageUploader';

interface CategoryFormModalProps {
  category?: Category | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const CategoryFormModal: React.FC<CategoryFormModalProps> = ({
  category,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { showToast } = useStore();
  const { refreshCategories } = useInventory();
  const isEditing = !!category;

  const [name, setName] = useState(category?.name || '');
  const [slug, setSlug] = useState(category?.slug || '');
  const [description, setDescription] = useState(category?.description || '');
  const [image, setImage] = useState(
    category?.image ||
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80'
  );
  const [isActive, setIsActive] = useState(category?.isActive ?? true);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Validation Error', 'Category name is required', 'warning');
      return;
    }

    const payload: Category = {
      id: category?.id || `cat-${Date.now()}`,
      name: name.trim().toUpperCase(),
      slug: slug.trim() || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: description.trim(),
      image: image.trim(),
      itemCount: category?.itemCount || 0,
      isActive,
    };

    await adminService.saveCategory(payload);
    await refreshCategories();
    showToast('Category Saved', `Category ${payload.name} saved!`, 'success');
    if (onSuccess) onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-reckless-dark border border-white/20 text-reckless-offwhite max-w-md w-full p-6 sm:p-8 shadow-2xl animate-fade-in z-10 max-h-[90vh] overflow-y-auto space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <FolderTree className="w-5 h-5 text-reckless-acid" />
            <h3 className="font-display font-bold text-lg uppercase text-white">
              {isEditing ? 'EDIT CATEGORY' : 'ADD CATEGORY'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1.5 text-reckless-muted hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
          <div className="space-y-1.5">
            <label className="text-reckless-muted uppercase">CATEGORY NAME</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!isEditing) setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
              }}
              placeholder="e.g. HOODIES, T-SHIRTS, CARGOS"
              className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 uppercase font-bold text-white focus:outline-none focus:border-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-reckless-muted uppercase">SLUG</label>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-reckless-muted uppercase">DESCRIPTION</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Category fit and fabric details..."
              className="w-full bg-reckless-black border border-white/20 p-3 text-white focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <ImageUploader
              label="CATEGORY COVER PHOTO"
              folder="categories"
              multiple={false}
              value={image}
              onChange={(val) => setImage(typeof val === 'string' ? val : val[0] || '')}
              helpText="Upload category cover photo from your device (saved to wwwroot/uploads/categories/)."
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer p-3 bg-black/40 border border-white/10">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 bg-black text-white rounded-none"
            />
            <span>ACTIVE IN NAVIGATION & SHOP</span>
          </label>

          <div className="pt-2 flex gap-3">
            <button type="submit" className="flex-1 streetwear-btn-primary py-3">
              SAVE CATEGORY
            </button>
            <button type="button" onClick={onClose} className="streetwear-btn-outline py-3 px-6">
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
