import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Category } from '../../types/product';
import { productService } from '../../services/productService';
import { adminService } from '../../services/adminService';
import { useStore } from '../../context/StoreContext';
import { useInventory } from '../../context/InventoryContext';
import { CategoryFormModal } from '../../components/admin/CategoryFormModal';
import { Plus, Edit2, Trash2, FolderTree } from 'lucide-react';

interface AdminCategoriesPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AdminCategoriesPage: React.FC<AdminCategoriesPageProps> = ({ onNavigate }) => {
  const { showToast } = useStore();
  const { refreshCategories: refreshGlobalCategories, refreshProducts } = useInventory();
  const [categories, setCategories] = useState<Category[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const fetchCategories = async () => {
    const data = await productService.getCategories();
    setCategories(data);
    refreshGlobalCategories();
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleToggleActive = async (cat: Category) => {
    const updated = { ...cat, isActive: !cat.isActive };
    await adminService.saveCategory(updated);
    showToast('Updated', `Category ${cat.name} is now ${updated.isActive ? 'ACTIVE' : 'INACTIVE'}`, 'info');
    fetchCategories();
    refreshProducts();
  };

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Delete category "${name}"?`)) {
      await adminService.deleteCategory(id);
      showToast('Deleted', `Category ${name} deleted.`, 'info');
      fetchCategories();
      refreshProducts();
    }
  };

  return (
    <AdminLayout
      currentPage="admin-categories"
      onNavigate={onNavigate}
      title="CATEGORY MANAGEMENT"
      subtitle={`MANAGING ${categories.length} PRODUCT CLASSIFICATIONS`}
      actions={
        <button
          onClick={() => {
            setEditingCategory(null);
            setModalOpen(true);
          }}
          className="streetwear-btn-primary py-2.5 px-4 text-xs flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>ADD CATEGORY</span>
        </button>
      }
    >
      <div className="bg-reckless-card border border-white/10 overflow-hidden font-mono text-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-reckless-black border-b border-white/10 uppercase text-reckless-muted text-[11px]">
              <tr>
                <th className="p-3.5">COVER</th>
                <th className="p-3.5">CATEGORY NAME</th>
                <th className="p-3.5">SLUG</th>
                <th className="p-3.5">DESCRIPTION</th>
                <th className="p-3.5">PIECES</th>
                <th className="p-3.5">STATUS</th>
                <th className="p-3.5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5">
                    <div className="w-12 h-14 bg-black border border-white/10 overflow-hidden">
                      <img src={cat.image} alt="" className="w-full h-full object-cover" />
                    </div>
                  </td>
                  <td className="p-3.5 font-display font-bold text-sm text-white">{cat.name}</td>
                  <td className="p-3.5 text-reckless-muted">{cat.slug}</td>
                  <td className="p-3.5 text-reckless-offwhite max-w-xs truncate">{cat.description}</td>
                  <td className="p-3.5 font-bold text-white">{cat.itemCount} items</td>
                  <td className="p-3.5">
                    <button
                      onClick={() => handleToggleActive(cat)}
                      className={`stamp-badge text-[10px] ${
                        cat.isActive ? 'border-reckless-acid text-reckless-acid bg-black' : 'border-white/20 text-reckless-muted'
                      }`}
                    >
                      {cat.isActive ? 'ACTIVE' : 'DISABLED'}
                    </button>
                  </td>
                  <td className="p-3.5 text-right space-x-2">
                    <button
                      onClick={() => {
                        setEditingCategory(cat);
                        setModalOpen(true);
                      }}
                      className="p-1.5 border border-white/20 hover:border-white text-white"
                      title="Edit Category"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id, cat.name)}
                      className="p-1.5 border border-red-900/40 text-red-400 hover:bg-red-950"
                      title="Delete Category"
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

      <CategoryFormModal
        category={editingCategory}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={() => {
          setModalOpen(false);
          fetchCategories();
        }}
      />
    </AdminLayout>
  );
};
