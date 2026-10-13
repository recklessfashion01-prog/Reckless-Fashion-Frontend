import React, { useState } from 'react';
import { X, Plus, Trash2, Check, Sparkles, Flame, Eye, Boxes } from 'lucide-react';
import { Product, ProductSize, ProductVariant, ProductColor } from '../../types/product';
import { useInventory } from '../../context/InventoryContext';
import { useStore } from '../../context/StoreContext';
import { ImageUploader } from '../common/ImageUploader';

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
  const {
    saveProduct,
    categories: dbCategories,
    collections: dbCollections,
    refreshCategories,
    refreshCollections,
  } = useInventory();
  const { showToast } = useStore();

  const isEditing = !!product;

  // Build dynamic category list from database + fallbacks
  const availableCategories = React.useMemo(() => {
    const list: string[] = [];
    dbCategories.forEach((c) => {
      if (c.name && !list.includes(c.name.trim())) {
        list.push(c.name.trim());
      }
    });
    if (product?.category && !list.includes(product.category.trim())) {
      list.push(product.category.trim());
    }
    ['T-Shirts', 'Hoodies', 'Pants', 'Jackets', 'Accessories'].forEach((cat) => {
      if (!list.includes(cat)) {
        list.push(cat);
      }
    });
    return list;
  }, [dbCategories, product?.category]);

  // Build dynamic collection list from database + fallbacks
  const availableCollections = React.useMemo(() => {
    const list: string[] = [];
    dbCollections.forEach((c) => {
      if (c.name && !list.includes(c.name.trim())) {
        list.push(c.name.trim());
      }
    });
    if (product?.collection && !list.includes(product.collection.trim())) {
      list.push(product.collection.trim());
    }
    ['DROP 01 — NO RULES', 'DROP 02 — CHAOS THEORY', 'Summer Capsule', 'Winter Heavyweight', 'Limited Edition Archive'].forEach((col) => {
      if (!list.includes(col)) {
        list.push(col);
      }
    });
    return list;
  }, [dbCollections, product?.collection]);

  const [name, setName] = useState(product?.name || '');
  const [slug, setSlug] = useState(product?.slug || '');
  const [tagline, setTagline] = useState(product?.tagline || '');
  const [category, setCategory] = useState(product?.category || (availableCategories[0] || 'T-Shirts'));
  const [isCustomCategory, setIsCustomCategory] = useState(false);
  const [customCategory, setCustomCategory] = useState('');

  const [collection, setCollection] = useState(product?.collection || (availableCollections[0] || 'DROP 01 — NO RULES'));
  const [isCustomCollection, setIsCustomCollection] = useState(false);
  const [customCollection, setCustomCollection] = useState('');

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

  // Variant Quantity / Stock Matrix Map: key = `${colorName}__${size}` -> stock number
  const [variantStocks, setVariantStocks] = useState<Record<string, number>>({});
  const [bulkStockValue, setBulkStockValue] = useState<number>(10);

  const handleStockChange = (colorName: string, size: ProductSize, qty: number) => {
    const key = `${colorName}__${size}`;
    setVariantStocks((prev) => ({
      ...prev,
      [key]: Math.max(0, qty),
    }));
  };

  const handleApplyBulkStock = () => {
    const newMap: Record<string, number> = { ...variantStocks };
    colors.forEach((c) => {
      sizes.forEach((s) => {
        newMap[`${c.name}__${s}`] = Math.max(0, bulkStockValue);
      });
    });
    setVariantStocks(newMap);
    showToast('Stock Applied', `Set all variants to ${bulkStockValue} units`, 'info');
  };

  const totalMatrixUnits = React.useMemo(() => {
    let sum = 0;
    colors.forEach((c) => {
      sizes.forEach((s) => {
        const key = `${c.name}__${s}`;
        sum += variantStocks[key] !== undefined ? variantStocks[key] : 10;
      });
    });
    return sum;
  }, [colors, sizes, variantStocks]);

  const prevIsOpenRef = React.useRef(false);
  const prevProductIdRef = React.useRef<string | undefined>(undefined);

  React.useEffect(() => {
    const isNowOpen = isOpen;
    const wasOpen = prevIsOpenRef.current;
    const currentProductId = product?.id;
    const prevProductId = prevProductIdRef.current;

    prevIsOpenRef.current = isNowOpen;
    prevProductIdRef.current = currentProductId;

    // Only re-initialize form state when modal actually opens or when switching to a different product
    if (isNowOpen && (!wasOpen || currentProductId !== prevProductId)) {
      refreshCategories();
      refreshCollections();
      if (product) {
        setName(product.name || '');
        setSlug(product.slug || '');
        setTagline(product.tagline || '');
        setCategory(product.category || 'T-Shirts');
        setIsCustomCategory(false);
        setCustomCategory('');
        setCollection(product.collection || 'DROP 01 — NO RULES');
        setIsCustomCollection(false);
        setCustomCollection('');
        setPrice(product.price || 950);
        setSalePrice(product.salePrice ?? '');
        setDescription(product.description || '');
        setMaterial(product.material || '');
        setFitDetails(product.fitDetails || '');
        setIsNewArrival(product.isNewArrival ?? true);
        setIsBestSeller(product.isBestSeller ?? false);
        setIsActive(product.isActive ?? true);
        setVideoUrl(product.videoUrl || '');
        setImages(product.images && product.images.length > 0 ? product.images : ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80']);
        setColors(product.colors || [{ name: 'Washed Black', hex: '#161616', code: 'BLK' }, { name: 'Vintage Off-White', hex: '#ebeae3', code: 'WHT' }]);
        setSizes(product.sizes || ['S', 'M', 'L', 'XL']);

        // Populate stock map from existing variants
        const stockMap: Record<string, number> = {};
        (product.variants || []).forEach((v) => {
          stockMap[`${v.color}__${v.size}`] = v.stock;
        });
        setVariantStocks(stockMap);
      } else {
        // Initialize new product defaults
        setName('');
        setSlug('');
        setTagline('');
        setCategory(availableCategories[0] || 'T-Shirts');
        setIsCustomCategory(false);
        setCustomCategory('');
        setCollection(availableCollections[0] || 'DROP 01 — NO RULES');
        setIsCustomCollection(false);
        setCustomCollection('');
        setPrice(950);
        setSalePrice('');
        setDescription('Constructed with custom 450 GSM French Terry and heavy distressed wash treatments.');
        setMaterial('100% Organic Heavyweight Cotton (320 GSM)');
        setFitDetails('Boxy oversized streetwear drape. True to size for intentional drape.');
        setIsNewArrival(true);
        setIsBestSeller(false);
        setIsActive(true);
        setVideoUrl('');
        setImages(['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80']);
        const initialColors = [
          { name: 'Washed Black', hex: '#161616', code: 'BLK' },
          { name: 'Vintage Off-White', hex: '#ebeae3', code: 'WHT' },
        ];
        const initialSizes: ProductSize[] = ['S', 'M', 'L', 'XL'];
        setColors(initialColors);
        setSizes(initialSizes);

        const stockMap: Record<string, number> = {};
        initialColors.forEach((c) => {
          initialSizes.forEach((s) => {
            stockMap[`${c.name}__${s}`] = 10;
          });
        });
        setVariantStocks(stockMap);
      }
    }
  }, [isOpen, product?.id]);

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

    // Build or maintain variants with custom entered stock
    const existingVariants = product?.variants || [];
    const generatedVariants: ProductVariant[] = [];

    colors.forEach((col) => {
      sizes.forEach((sz) => {
        const key = `${col.name}__${sz}`;
        const enteredStock = variantStocks[key] !== undefined ? Math.max(0, Number(variantStocks[key])) : 10;
        const found = existingVariants.find((v) => v.color === col.name && v.size === sz);
        const skuCode = found?.sku || `RC-${col.code || 'VAR'}-${sz}-${Math.floor(100 + Math.random() * 900)}`;

        generatedVariants.push({
          id: found?.id || `v-${Date.now()}-${col.name.replace(/\s+/g, '')}-${sz}`,
          color: col.name,
          colorHex: col.hex,
          size: sz,
          sku: skuCode,
          stock: enteredStock,
          isAvailable: enteredStock > 0,
        });
      });
    });

    const effectiveCategory = (isCustomCategory ? customCategory.trim() : category.trim()) || 'T-Shirts';
    const effectiveCollection = (isCustomCollection ? customCollection.trim() : collection.trim()) || 'DROP 01 — NO RULES';

    const finalProduct: Product = {
      id: product?.id || `prod-${Date.now()}`,
      name: name.trim(),
      slug: slug.trim() || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      tagline: tagline.trim(),
      category: effectiveCategory,
      collection: effectiveCollection,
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
              <div className="flex items-center justify-between">
                <label className="block font-mono text-xs uppercase text-reckless-muted">
                  CATEGORY
                </label>
                <button
                  type="button"
                  onClick={() => setIsCustomCategory(!isCustomCategory)}
                  className="text-[10px] font-mono text-reckless-acid hover:underline uppercase"
                >
                  {isCustomCategory ? '← CHOOSE EXISTING' : '+ NEW CATEGORY'}
                </button>
              </div>
              {isCustomCategory ? (
                <input
                  type="text"
                  required
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder="e.g. SWEATERS, OVERSIZED KNITWEAR..."
                  className="w-full bg-reckless-black border border-reckless-acid px-3.5 py-2.5 text-xs font-mono uppercase text-white focus:outline-none"
                />
              ) : (
                <select
                  value={category}
                  onChange={(e) => {
                    if (e.target.value === '__NEW__') {
                      setIsCustomCategory(true);
                    } else {
                      setCategory(e.target.value);
                    }
                  }}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono uppercase text-white focus:outline-none focus:border-white"
                >
                  {availableCategories.map((c) => (
                    <option key={c} value={c}>
                      {c.toUpperCase()}
                    </option>
                  ))}
                  <option value="__NEW__">+ CREATE NEW CATEGORY...</option>
                </select>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block font-mono text-xs uppercase text-reckless-muted">
                  COLLECTION / DROP
                </label>
                <button
                  type="button"
                  onClick={() => setIsCustomCollection(!isCustomCollection)}
                  className="text-[10px] font-mono text-reckless-acid hover:underline uppercase"
                >
                  {isCustomCollection ? '← CHOOSE EXISTING' : '+ NEW DROP'}
                </button>
              </div>
              {isCustomCollection ? (
                <input
                  type="text"
                  required
                  value={customCollection}
                  onChange={(e) => setCustomCollection(e.target.value)}
                  placeholder="e.g. DROP 03 — ACID HORIZON..."
                  className="w-full bg-reckless-black border border-reckless-acid px-3.5 py-2.5 text-xs font-mono uppercase text-white focus:outline-none"
                />
              ) : (
                <select
                  value={collection}
                  onChange={(e) => {
                    if (e.target.value === '__NEW__') {
                      setIsCustomCollection(true);
                    } else {
                      setCollection(e.target.value);
                    }
                  }}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono uppercase text-white focus:outline-none focus:border-white"
                >
                  {availableCollections.map((col) => (
                    <option key={col} value={col}>
                      {col.toUpperCase()}
                    </option>
                  ))}
                  <option value="__NEW__">+ CREATE NEW DROP CAPSULE...</option>
                </select>
              )}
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

            {salePrice && Number(salePrice) < price && price > 0 && (
              <div className="col-span-2 p-2.5 bg-reckless-acid/10 border border-reckless-acid/30 flex items-center justify-between font-mono text-xs text-reckless-acid">
                <span className="font-bold">
                  🔥 AUTO-DETECTED DISCOUNT: -{Math.round(((price - Number(salePrice)) / price) * 100)}% OFF
                </span>
                <span className="text-reckless-offwhite">
                  Customer Saves: {price - Number(salePrice)} EGP
                </span>
              </div>
            )}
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

          {/* Quantity of Each Item (Inventory Matrix) */}
          <div className="space-y-3 p-4 bg-reckless-black border border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
              <div>
                <label className="font-mono text-xs uppercase text-white font-bold flex items-center gap-1.5">
                  <Boxes className="w-4 h-4 text-reckless-acid" />
                  QUANTITY OF EACH ITEM ({colors.length * sizes.length} COMBINATIONS)
                </label>
                <p className="text-[11px] font-mono text-reckless-muted mt-0.5">
                  Set warehouse inventory units for each color and size variation.
                </p>
              </div>

              {/* Bulk Apply & Total Stock Badge */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5 bg-reckless-card border border-white/20 px-2.5 py-1">
                  <span className="font-mono text-[10px] text-reckless-muted uppercase">SET ALL:</span>
                  <input
                    type="number"
                    min="0"
                    value={bulkStockValue}
                    onChange={(e) => setBulkStockValue(Math.max(0, Number(e.target.value)))}
                    className="w-16 bg-black border border-white/20 px-2 py-1 text-xs font-mono text-white text-center focus:outline-none focus:border-white"
                  />
                  <button
                    type="button"
                    onClick={handleApplyBulkStock}
                    className="px-2.5 py-1 bg-white/10 hover:bg-white text-white hover:text-black font-mono text-[10px] uppercase font-bold transition-colors"
                  >
                    APPLY
                  </button>
                </div>

                <div className="bg-black border border-white/10 px-3 py-1 text-right">
                  <span className="font-mono text-[9px] text-reckless-muted block uppercase">TOTAL STOCK</span>
                  <span className="font-bebas text-base text-reckless-acid tracking-wider">
                    {totalMatrixUnits} UNITS
                  </span>
                </div>
              </div>
            </div>

            {/* Matrix Items */}
            {colors.length === 0 || sizes.length === 0 ? (
              <p className="font-mono text-xs text-reckless-muted italic py-3 text-center">
                Add at least one color and one size above to configure stock quantities.
              </p>
            ) : (
              <div className="max-h-64 overflow-y-auto space-y-1.5 pr-1 divide-y divide-white/5">
                {colors.flatMap((c) =>
                  sizes.map((s) => {
                    const key = `${c.name}__${s}`;
                    const qty = variantStocks[key] !== undefined ? variantStocks[key] : 10;
                    return (
                      <div
                        key={key}
                        className="pt-2 pb-1 flex items-center justify-between gap-3 text-xs font-mono"
                      >
                        <div className="flex items-center gap-2 min-w-[130px]">
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-white/30 shrink-0"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span className="text-white truncate font-bold">{c.name}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 bg-white/10 border border-white/20 text-white font-display text-xs font-bold min-w-[32px] text-center">
                            {s}
                          </span>
                          <span className="text-[10px] text-reckless-muted hidden sm:inline">
                            SKU: RC-{(c.code || 'VAR')}-{s}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <label className="text-[10px] text-reckless-muted uppercase hidden sm:inline">
                            QUANTITY:
                          </label>
                          <input
                            type="number"
                            min="0"
                            value={qty}
                            onChange={(e) =>
                              handleStockChange(c.name, s, Math.max(0, Number(e.target.value)))
                            }
                            className={`w-24 bg-black border px-2.5 py-1.5 text-xs font-mono font-bold text-white text-right focus:outline-none transition-colors ${
                              qty === 0
                                ? 'border-red-800 text-red-400'
                                : 'border-white/20 focus:border-reckless-acid'
                            }`}
                          />
                          <span className="text-[10px] text-reckless-muted">PCS</span>
                          {qty === 0 ? (
                            <span className="text-[9px] font-mono px-1.5 py-0.5 bg-red-950 text-red-400 border border-red-800">
                              OOS
                            </span>
                          ) : qty <= 4 ? (
                            <span className="text-[9px] font-mono px-1.5 py-0.5 bg-amber-950 text-amber-300 border border-amber-800">
                              LOW
                            </span>
                          ) : null}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>

          {/* Images */}
          <div className="p-4 bg-reckless-black border border-white/10">
            <ImageUploader
              label="PRODUCT PHOTO GALLERY"
              folder="products"
              multiple={true}
              maxFiles={10}
              value={images}
              onChange={(newImgs) => setImages(Array.isArray(newImgs) ? newImgs : [newImgs])}
              helpText="Upload product shots from your device or drag & drop. First photo acts as primary cover."
            />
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
