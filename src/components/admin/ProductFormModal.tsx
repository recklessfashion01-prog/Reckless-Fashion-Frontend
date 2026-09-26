import React, { useState } from 'react';
import { X, Plus, Trash2, Check, Sparkles, Flame, Eye } from 'lucide-react';
import { Product, ProductSize, ProductVariant, ProductColor } from '../../types/product';
import { useInventory } from '../../context/InventoryContext';
import { useStore } from '../../context/StoreContext';

interface ProductFormModalProps {
  product?: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  product,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { saveProduct } = useInventory();
  const { showToast } = useStore();

  const isEditing = !!product;

  const [name, setName] = useState(product?.name || '');
  const [slug, setSlug] = useState(product?.slug || '');
  const [tagline, setTagline] = useState(product?.tagline || '');
  const [category, setCategory] = useState(product?.category || 'T-Shirts');
  const [collection, setCollection] = useState(product?.collection || 'DROP 01');
  const [price, setPrice] = useState(product?.price || 950);
  const [salePrice, setSalePrice] = useState(product?.salePrice || '');
  const [description, setDescription] = useState(
    product?.description ||
      'Constructed with custom 450 GSM French Terry and heavy distressed wash treatments.'
  );
  const [material, setMaterial] = useState(
    product?.material || '100% Organic Heavyweight Cotton (320 GSM)'
  );
  const [fitDetails, setFitDetails] = useState(
    product?.fitDetails || 'Boxy oversized streetwear drape. True to size for intentional drape.'
  );
  const [isNewArrival, setIsNewArrival] = useState(product?.isNewArrival ?? true);
  const [isBestSeller, setIsBestSeller] = useState(product?.isBestSeller ?? false);
  const [isActive, setIsActive] = useState(product?.isActive ?? true);
  const [videoUrl, setVideoUrl] = useState(product?.videoUrl || '');

  const [images, setImages] = useState<string[]>(
    product?.images && product.images.length > 0
      ? product.images
      : ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80']
  );
  const [newImageUrl, setNewImageUrl] = useState('');

  const [colors, setColors] = useState<ProductColor[]>(
    product?.colors || [
      { name: 'Washed Black', hex: '#161616', code: 'BLK' },
      { name: 'Vintage Off-White', hex: '#ebeae3', code: 'WHT' },
    ]
  );
  const [newColorName, setNewColorName] = useState('');
  const [newColorHex, setNewColorHex] = useState('#161616');

  const [sizes, setSizes] = useState<ProductSize[]>(
    product?.sizes || ['S', 'M', 'L', 'XL']
  );

  if (!isOpen) return null;

  const handleAddImage = () => {
    if (newImageUrl.trim()) {
      setImages((prev) => [...prev, newImageUrl.trim()]);
      setNewImageUrl('');
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddColor = () => {
    if (newColorName.trim()) {
      const code = newColorName.substring(0, 3).toUpperCase();
      setColors((prev) => [...prev, { name: newColorName.trim(), hex: newColorHex, code }]);
      setNewColorName('');
    }
  };

  const handleRemoveColor = (index: number) => {
    setColors((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleSize = (size: ProductSize) => {
    if (sizes.includes(size)) {
      setSizes((prev) => prev.filter((s) => s !== size));
    } else {
      setSizes((prev) => [...prev, size]);
    }
  };

  const handleNameChange = (val: string) => {
    setName(val);
    if (!isEditing) {
      setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Name Required', 'Product title cannot be empty', 'warning');
      return;
    }

    if (colors.length === 0 || sizes.length === 0) {
      showToast('Variants Incomplete', 'Add at least 1 color and 1 size.', 'warning');
      return;
    }

    // Build or maintain variants
    const existingVariants = product?.variants || [];
    const generatedVariants: ProductVariant[] = [];

    colors.forEach((col) => {
      sizes.forEach((sz) => {
        const found = existingVariants.find((v) => v.color === col.name && v.size === sz);
        if (found) {
          generatedVariants.push(found);
        } else {
          const skuCode = `RC-${col.code || 'VAR'}-${sz}-${Math.floor(100 + Math.random() * 900)}`;
          generatedVariants.push({
            id: `v-${Date.now()}-${col.name}-${sz}`,
            color: col.name,
            colorHex: col.hex,
            size: sz,
            sku: skuCode,
            stock: 8, // initial default stock
            isAvailable: true,
          });
        }
      });
    });

    const finalProduct: Product = {
      id: product?.id || `prod-${Date.now()}`,
      name: name.trim(),
      slug: slug.trim() || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      tagline: tagline.trim(),
      category,
      collection,
      price: Number(price),
      salePrice: salePrice ? Number(salePrice) : undefined,
      isNewArrival,
      isBestSeller,
      isActive,
      description,
      material,
      careInstructions: product?.careInstructions || [
        'Machine wash cold inside out (30°C)',
        'Do not tumble dry',
        'Dry in shade'
      ],
      fitDetails,
      images,
      videoUrl: videoUrl.trim() || undefined,
      colors,
      sizes,
      variants: generatedVariants,
      reviews: product?.reviews || [],
      rating: product?.rating || 5.0,
      reviewCount: product?.reviewCount || 0,
      createdAt: product?.createdAt || new Date().toISOString().split('T')[0],
    };

    await saveProduct(finalProduct);
    showToast('Product Saved', `Saved ${finalProduct.name} successfully!`, 'success');
    if (onSuccess) onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-reckless-dark border border-white/20 text-reckless-offwhite max-w-3xl w-full p-6 sm:p-8 shadow-2xl animate-fade-in z-10 max-h-[92vh] overflow-y-auto space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <span className="font-mono text-xs text-reckless-acid uppercase tracking-wider block">
              {isEditing ? 'EDIT PRODUCT' : 'CREATE NEW STREETWEAR PIECE'}
            </span>
            <h3 className="font-display font-bold text-xl uppercase text-white">
              {isEditing ? product?.name : 'ADD PRODUCT TO CATALOG'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1.5 text-reckless-muted hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2 space-y-1.5">
              <label className="block font-mono text-xs uppercase text-reckless-muted">
                PRODUCT TITLE
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. RECKLESS HEAVYWEIGHT ACID OVERSIZED TEE"
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-white uppercase"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-xs uppercase text-reckless-muted">
                URL SLUG
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-xs uppercase text-reckless-muted">
                TAGLINE / SUB-HEADER
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="e.g. 450 GSM HEAVYWEIGHT /// ACID WASH"
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white uppercase focus:outline-none focus:border-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-xs uppercase text-reckless-muted">
                CATEGORY
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono uppercase text-white focus:outline-none focus:border-white"
              >
                <option value="T-Shirts">T-Shirts</option>
                <option value="Hoodies">Hoodies</option>
                <option value="Pants">Pants</option>
                <option value="Jackets">Jackets</option>
                <option value="Accessories">Accessories</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-xs uppercase text-reckless-muted">
                COLLECTION / DROP
              </label>
              <select
                value={collection}
                onChange={(e) => setCollection(e.target.value)}
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono uppercase text-white focus:outline-none focus:border-white"
              >
                <option value="DROP 01">DROP 01 — NO RULES</option>
                <option value="DROP 02">DROP 02 — CHAOS THEORY</option>
                <option value="Summer Drop">Summer Capsule</option>
                <option value="Winter Drop">Winter Heavyweight</option>
                <option value="Limited Edition">Limited Edition Archive</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-xs uppercase text-reckless-muted">
                BASE PRICE (EGP)
              </label>
              <input
                type="number"
                required
                min="0"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-xs uppercase text-reckless-muted">
                SALE PRICE (EGP) (OPTIONAL)
              </label>
              <input
                type="number"
                min="0"
                value={salePrice}
                onChange={(e) => setSalePrice(e.target.value)}
                placeholder="Leave blank for regular price"
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-white"
              />
            </div>
          </div>

          {/* Colorways */}
          <div className="space-y-3 p-4 bg-reckless-black border border-white/10">
            <label className="block font-mono text-xs uppercase text-reckless-muted font-bold">
              COLORWAYS ({colors.length})
            </label>
            <div className="flex flex-wrap gap-2">
              {colors.map((c, i) => (
                <div
                  key={c.name}
                  className="flex items-center gap-2 px-3 py-1.5 border border-white/20 bg-reckless-card text-xs font-mono"
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white/30"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span>{c.name}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveColor(i)}
                    className="text-reckless-muted hover:text-red-400 ml-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-2">
              <input
                type="text"
                value={newColorName}
                onChange={(e) => setNewColorName(e.target.value)}
                placeholder="Color Name (e.g. Acid Lime)"
                className="flex-1 bg-black border border-white/20 px-3 py-2 text-xs font-mono text-white focus:outline-none"
              />
              <input
                type="color"
                value={newColorHex}
                onChange={(e) => setNewColorHex(e.target.value)}
                className="w-10 h-9 p-0 bg-transparent border border-white/20 cursor-pointer"
              />
              <button
                type="button"
                onClick={handleAddColor}
                className="streetwear-btn-outline py-2 px-4 text-xs font-mono font-bold"
              >
                ADD COLOR
              </button>
            </div>
          </div>

          {/* Sizes */}
          <div className="space-y-2 p-4 bg-reckless-black border border-white/10">
            <label className="block font-mono text-xs uppercase text-reckless-muted font-bold">
              AVAILABLE SIZES
            </label>
            <div className="flex gap-2">
              {(['S', 'M', 'L', 'XL', 'XXL'] as ProductSize[]).map((sz) => {
                const isSelected = sizes.includes(sz);
                return (
                  <button
                    type="button"
                    key={sz}
                    onClick={() => toggleSize(sz)}
                    className={`py-2 px-4 text-xs font-display font-bold border transition-all ${
                      isSelected
                        ? 'border-white bg-white text-black'
                        : 'border-white/20 text-reckless-muted hover:border-white/40'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Images */}
          <div className="space-y-3 p-4 bg-reckless-black border border-white/10">
            <label className="block font-mono text-xs uppercase text-reckless-muted font-bold">
              IMAGE GALLERY ({images.length})
            </label>
            <div className="flex flex-wrap gap-3">
              {images.map((img, i) => (
                <div key={i} className="relative w-20 h-24 border border-white/20 group overflow-hidden">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(i)}
                    className="absolute inset-0 bg-black/70 flex items-center justify-center text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-2">
              <input
                type="url"
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                placeholder="Image URL (Unsplash or direct JPG/PNG link)..."
                className="flex-1 bg-black border border-white/20 px-3 py-2 text-xs font-mono text-white focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddImage}
                className="streetwear-btn-outline py-2 px-4 text-xs font-mono font-bold"
              >
                ADD IMAGE
              </button>
            </div>
          </div>

          {/* Description & Materials */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="block font-mono text-xs uppercase text-reckless-muted">
                DESCRIPTION
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-reckless-black border border-white/20 p-3 text-xs font-mono text-white focus:outline-none focus:border-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-xs uppercase text-reckless-muted">
                MATERIAL & SPECS
              </label>
              <input
                type="text"
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-white"
              />
            </div>
          </div>

          {/* Badges & Flags */}
          <div className="flex flex-wrap gap-6 p-4 bg-reckless-card border border-white/10 font-mono text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isNewArrival}
                onChange={(e) => setIsNewArrival(e.target.checked)}
                className="w-4 h-4 rounded-none bg-black text-reckless-acid"
              />
              <span>NEW DROP BADGE</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isBestSeller}
                onChange={(e) => setIsBestSeller(e.target.checked)}
                className="w-4 h-4 rounded-none bg-black text-reckless-accent"
              />
              <span>BEST SELLER BADGE</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-4 h-4 rounded-none bg-black text-white"
              />
              <span>ACTIVE IN STORE</span>
            </label>
          </div>

          {/* Submit */}
          <div className="pt-3 flex gap-3">
            <button
              type="submit"
              className="flex-1 streetwear-btn-primary py-4 text-xs font-bold"
            >
              {isEditing ? 'UPDATE PRODUCT & MATRIX' : 'PUBLISH PRODUCT TO STORE'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="streetwear-btn-outline py-4 px-6 text-xs"
            >
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
