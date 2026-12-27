import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useInventory } from '../../context/InventoryContext';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types/product';
import { ProductFormModal } from '../../components/admin/ProductFormModal';
import { VariantMatrixEditor } from '../../components/admin/VariantMatrixEditor';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Boxes,
  Eye,
  EyeOff,
  Flame,
  Sparkles,
  Layers,
  X,
  Link2,
  Check,
} from 'lucide-react';
import { shareProduct } from '../../utils/navigation';

interface AdminProductsPageProps {
  onNavigate: (page: string, params?: any) => void;
  initialAction?: string;
}

export const AdminProductsPage: React.FC<AdminProductsPageProps> = ({
  onNavigate,
  initialAction,
}) => {
  const { products, categories: dbCategories, saveProduct, deleteProduct, refreshCategories } = useInventory();
  const { showToast } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [productModalOpen, setProductModalOpen] = useState(initialAction === 'new');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [matrixProduct, setMatrixProduct] = useState<Product | null>(null);
  const [copiedProductId, setCopiedProductId] = useState<string | null>(null);

  const handleCopyProductLink = async (product: Product) => {
    const result = await shareProduct(product, { preferNativeShare: false });
    if (result.status === 'copied') {
      setCopiedProductId(product.id);
      showToast('Product Link Copied', `${product.name} direct link copied for sharing!`, 'success');
      window.setTimeout(() => {
        setCopiedProductId((current) => (current === product.id ? null : current));
      }, 2000);
    } else {
      showToast('Copy Failed', 'Could not copy product link.', 'error');
    }
  };

  React.useEffect(() => {
    refreshCategories();
  }, []);

  const categories = React.useMemo(() => {
    const set = new Set<string>();
    dbCategories.forEach((c) => {
      if (c.name) set.add(c.name.trim());
    });
    products.forEach((p) => {
      if (p.category) set.add(p.category.trim());
    });
    ['T-Shirts', 'Hoodies', 'Pants', 'Jackets', 'Accessories'].forEach((cat) => set.add(cat));
    return ['all', ...Array.from(set)];
  }, [dbCategories, products]);

  const filteredProducts = products.filter((p) => {
    if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      return (
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.collection.toLowerCase().includes(term) ||
        p.slug.toLowerCase().includes(term)
      );
    }
    return true;
  });

  const handleToggleActive = async (p: Product) => {
    const updated = { ...p, isActive: !p.isActive };
    await saveProduct(updated);
    showToast('Status Updated', `${p.name} is now ${updated.isActive ? 'ACTIVE' : 'INACTIVE'}`, 'info');
  };

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      await deleteProduct(id);
      showToast('Product Deleted', `Removed ${name} from catalog.`, 'info');
    }
  };

  return (
    <AdminLayout
      currentPage="admin-products"
      onNavigate={onNavigate}
      title="PRODUCT CATALOG MANAGEMENT"
      subtitle={`TOTAL ${products.length} STREETWEAR PIECES IN DATABASE`}
      actions={
        <button
          onClick={() => {
            setEditingProduct(null);
            setProductModalOpen(true);
          }}
          className="streetwear-btn-primary py-2.5 px-4 text-xs flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>ADD NEW PRODUCT</span>
        </button>
      }
    >
      <div className="space-y-6">
        {/* Search and Filters */}
        <div className="bg-reckless-card border border-white/10 p-5 space-y-4 font-mono text-xs">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="SEARCH PRODUCTS BY TITLE, CATEGORY, OR DROP..."
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-white uppercase"
              />
              <Search className="w-4 h-4 text-reckless-muted absolute right-3 top-3" />
            </div>

            <div className="w-full sm:w-56">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 uppercase text-white focus:outline-none"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c === 'all' ? 'ALL CATEGORIES' : c.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Product List Table */}
        <div className="bg-reckless-card border border-white/10 overflow-hidden font-mono text-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-reckless-black border-b border-white/10 uppercase text-reckless-muted text-[11px]">
                <tr>
                  <th className="p-3.5">PRODUCT</th>
                  <th className="p-3.5">CATEGORY / DROP</th>
                  <th className="p-3.5">PRICE</th>
                  <th className="p-3.5">VARIANTS</th>
                  <th className="p-3.5">TOTAL STOCK</th>
                  <th className="p-3.5">STATUS</th>
                  <th className="p-3.5 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredProducts.map((product) => {
                  const totalStock = product.variants.reduce((s, v) => s + v.stock, 0);

                  return (
                    <tr key={product.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-14 bg-black border border-white/10 shrink-0 overflow-hidden">
                            <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <span className="font-display font-bold text-xs uppercase text-white block">
                              {product.name}
                            </span>
                            <div className="flex items-center gap-2 mt-1">
                              {product.isNewArrival && (
                                <span className="stamp-badge border-reckless-acid/50 text-reckless-acid text-[9px] px-1.5 py-0">
                                  NEW DROP
                                </span>
                              )}
                              {product.isBestSeller && (
                                <span className="stamp-badge border-reckless-accent/50 text-reckless-accent text-[9px] px-1.5 py-0">
                                  BEST SELLER
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <span className="text-white block font-bold">{product.category}</span>
                        <span className="text-reckless-muted text-[10px]">{product.collection}</span>
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <span className="font-bold text-white">{product.salePrice || product.price} EGP</span>
                        {product.salePrice && product.salePrice < product.price && (
                          <div className="flex items-center gap-1.5 mt-0.5 font-mono">
                            <span className="text-[10px] text-reckless-muted line-through">
                              {product.price} EGP
                            </span>
                            <span className="text-[9px] font-bold px-1 bg-reckless-acid text-black">
                              -{Math.round(((product.price - product.salePrice) / product.price) * 100)}%
                            </span>
                          </div>
                        )}
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <span className="text-white">{product.colors.length} colors • {product.sizes.length} sizes</span>
                        <span className="text-reckless-muted text-[10px] block">
                          ({product.variants.length} SKU variants)
                        </span>
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <span className={`font-bold ${totalStock === 0 ? 'text-reckless-red' : totalStock <= 10 ? 'text-reckless-orange' : 'text-reckless-acid'}`}>
                          {totalStock} units
                        </span>
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <button
                          onClick={() => handleToggleActive(product)}
                          className={`stamp-badge text-[10px] cursor-pointer ${
                            product.isActive
                              ? 'border-reckless-acid text-reckless-acid bg-black'
                              : 'border-white/20 text-reckless-muted'
                          }`}
                        >
                          {product.isActive ? 'ACTIVE' : 'DISABLED'}
                        </button>
                      </td>
                      <td className="p-3.5 text-right whitespace-nowrap space-x-2">
                        <button
                          onClick={() => handleCopyProductLink(product)}
                          className={`p-1.5 border transition-colors ${
                            copiedProductId === product.id
                              ? 'border-reckless-acid bg-reckless-acid text-black'
                              : 'border-white/20 hover:border-reckless-acid hover:text-reckless-acid text-white'
                          }`}
                          title="Copy Direct Product Link for Posts"
                        >
                          {copiedProductId === product.id ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Link2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          onClick={() => setMatrixProduct(product)}
                          className="px-2.5 py-1.5 border border-reckless-acid/40 text-reckless-acid hover:bg-reckless-acid hover:text-black transition-colors uppercase text-[10px] font-bold"
                          title="Open Variant Inventory Matrix"
                        >
                          <Boxes className="w-3.5 h-3.5 inline mr-1" />
                          MATRIX
                        </button>
                        <button
                          onClick={() => {
                            setEditingProduct(product);
                            setProductModalOpen(true);
                          }}
                          className="p-1.5 border border-white/20 hover:border-white text-white transition-colors"
                          title="Edit Details"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id, product.name)}
                          className="p-1.5 border border-red-900/40 text-red-400 hover:bg-red-950 transition-colors"
                          title="Delete Product"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Product Form Modal */}
      <ProductFormModal
        product={editingProduct}
        isOpen={productModalOpen}
        onClose={() => {
          setProductModalOpen(false);
          setEditingProduct(null);
        }}
        onSuccess={() => {
          setProductModalOpen(false);
          setEditingProduct(null);
        }}
      />

      {/* Variant Matrix Modal */}
      {matrixProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={() => setMatrixProduct(null)} />
          <div className="relative max-w-4xl w-full z-10">
            <button
              onClick={() => setMatrixProduct(null)}
              className="absolute -top-10 right-0 p-2 text-white hover:text-reckless-acid"
            >
              <X className="w-6 h-6" />
            </button>
            <VariantMatrixEditor product={matrixProduct} onClose={() => setMatrixProduct(null)} />
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
