import { Product } from '../types/product';

export const mockProducts: Product[] = [
  {
    id: 'prod-01',
    name: 'RECKLESS ARCHIVE OVERSIZED HEAVY TEE',
    slug: 'reckless-archive-oversized-heavy-tee',
    tagline: '320 GSM COMBED COTTON /// VINTAGE ACID WASH',
    category: 'T-Shirts',
    collection: 'DROP 01',
    price: 850,
    salePrice: 720,
    isNewArrival: true,
    isBestSeller: true,
    isActive: true,
    description: 'Constructed from ultra-heavy 320 GSM organic cotton with a custom stone acid wash. Features dropped shoulders, a thick 1.25" ribbed collar, raw hem details, and our iconic signature grunge back graphic screenprinted with water-based crackle ink.',
    material: '100% Combed Heavyweight Organic Cotton (320 GSM). Preshrunk fabric with silicone wash treatment for soft hand-feel.',
    careInstructions: [
      'Machine wash cold (30°C) inside out',
      'Do not bleach or tumble dry',
      'Iron inside out on low heat',
      'Hang dry in shade to preserve distressed wash'
    ],
    fitDetails: 'Boxy oversized streetwear fit. True to size for intentional oversized silhouette. Size down for regular fit.',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1200&q=80'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-man-in-a-hoodie-in-a-dark-room-42861-large.mp4',
    colors: [
      { name: 'Washed Black', hex: '#161616', code: 'BLK' },
      { name: 'Vintage Off-White', hex: '#ebeae3', code: 'WHT' },
      { name: 'Acid Charcoal', hex: '#2b2b2e', code: 'ACID' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: [
      { id: 'v-1-blk-s', color: 'Washed Black', colorHex: '#161616', size: 'S', sku: 'RC-TS01-BLK-S', stock: 5, isAvailable: true },
      { id: 'v-1-blk-m', color: 'Washed Black', colorHex: '#161616', size: 'M', sku: 'RC-TS01-BLK-M', stock: 12, isAvailable: true },
      { id: 'v-1-blk-l', color: 'Washed Black', colorHex: '#161616', size: 'L', sku: 'RC-TS01-BLK-L', stock: 8, isAvailable: true },
      { id: 'v-1-blk-xl', color: 'Washed Black', colorHex: '#161616', size: 'XL', sku: 'RC-TS01-BLK-XL', stock: 4, isAvailable: true },
      { id: 'v-1-blk-xxl', color: 'Washed Black', colorHex: '#161616', size: 'XXL', sku: 'RC-TS01-BLK-XXL', stock: 2, isAvailable: true },
      
      { id: 'v-1-wht-s', color: 'Vintage Off-White', colorHex: '#ebeae3', size: 'S', sku: 'RC-TS01-WHT-S', stock: 10, isAvailable: true },
      { id: 'v-1-wht-m', color: 'Vintage Off-White', colorHex: '#ebeae3', size: 'M', sku: 'RC-TS01-WHT-M', stock: 7, isAvailable: true },
      { id: 'v-1-wht-l', color: 'Vintage Off-White', colorHex: '#ebeae3', size: 'L', sku: 'RC-TS01-WHT-L', stock: 3, isAvailable: true },
      { id: 'v-1-wht-xl', color: 'Vintage Off-White', colorHex: '#ebeae3', size: 'XL', sku: 'RC-TS01-WHT-XL', stock: 0, isAvailable: false }, // Zero stock test
      { id: 'v-1-wht-xxl', color: 'Vintage Off-White', colorHex: '#ebeae3', size: 'XXL', sku: 'RC-TS01-WHT-XXL', stock: 0, isAvailable: false },

      { id: 'v-1-acid-s', color: 'Acid Charcoal', colorHex: '#2b2b2e', size: 'S', sku: 'RC-TS01-ACID-S', stock: 4, isAvailable: true },
      { id: 'v-1-acid-m', color: 'Acid Charcoal', colorHex: '#2b2b2e', size: 'M', sku: 'RC-TS01-ACID-M', stock: 9, isAvailable: true },
      { id: 'v-1-acid-l', color: 'Acid Charcoal', colorHex: '#2b2b2e', size: 'L', sku: 'RC-TS01-ACID-L', stock: 6, isAvailable: true },
      { id: 'v-1-acid-xl', color: 'Acid Charcoal', colorHex: '#2b2b2e', size: 'XL', sku: 'RC-TS01-ACID-XL', stock: 3, isAvailable: true },
      { id: 'v-1-acid-xxl', color: 'Acid Charcoal', colorHex: '#2b2b2e', size: 'XXL', sku: 'RC-TS01-ACID-XXL', stock: 1, isAvailable: true },
    ],
    reviews: [
      {
        id: 'rev-01',
        orderId: 'RC-10101',
        userId: 'usr-01',
        userName: 'Karim Mostafa',
        rating: 5,
        title: 'Insane quality and heavy fabric',
        comment: 'The 320 GSM weight feels indestructible. Collar doesn’t sag after washing, and the print looks even better in person.',
        createdAt: '2026-09-18',
        verifiedPurchase: true,
        fitFeedback: 'True to Size',
        isApproved: true,
        images: ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=400&q=80']
      },
      {
        id: 'rev-02',
        orderId: 'RC-10142',
        userId: 'usr-02',
        userName: 'Youssef El-Shamy',
        rating: 5,
        title: 'Best streetwear tee in Egypt hands down',
        comment: 'Boxy cut is on point. Got L for a 183cm height and it sits perfectly on cargo pants.',
        createdAt: '2026-09-21',
        verifiedPurchase: true,
        fitFeedback: 'True to Size',
        isApproved: true,
      }
    ],
    rating: 4.9,
    reviewCount: 28,
    createdAt: '2026-09-01',
  },
  {
    id: 'prod-02',
    name: 'CHAOS FRENCH TERRY DISTRESSED HOODIE',
    slug: 'chaos-french-terry-distressed-hoodie',
    tagline: '450 GSM HEAVYWEIGHT /// RAW EDGE HOOD',
    category: 'Hoodies',
    collection: 'DROP 01',
    price: 1650,
    salePrice: 1450,
    isNewArrival: true,
    isBestSeller: true,
    isActive: true,
    description: 'Engineered from ultra-dense 450 GSM diagonal loop French Terry. Double-layered crossover hood without drawstrings for a clean architectural silhouette. Hand-distressed cuffs and hem with industrial matte metal branding tag at the pocket.',
    material: '100% Heavy French Terry Loopback Cotton (450 GSM). Ribbed cuffs with 5% elastane for shape retention.',
    careInstructions: [
      'Machine wash cold delicate cycle',
      'Dry flat on towel',
      'Do not wring or tumble dry',
      'Do not iron directly on metal tag'
    ],
    fitDetails: 'Oversized boxy streetwear drape. Dropped shoulder cut with cropped waistband.',
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=1200&q=80'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-man-in-a-hoodie-in-a-dark-room-42861-large.mp4',
    colors: [
      { name: 'Pitch Black', hex: '#0f0f10', code: 'BLK' },
      { name: 'Bleached Heather Grey', hex: '#a8a8a4', code: 'GRY' },
      { name: 'Raw Bone', hex: '#dfdcce', code: 'BONE' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: [
      { id: 'v-2-blk-s', color: 'Pitch Black', colorHex: '#0f0f10', size: 'S', sku: 'RC-HD02-BLK-S', stock: 6, isAvailable: true },
      { id: 'v-2-blk-m', color: 'Pitch Black', colorHex: '#0f0f10', size: 'M', sku: 'RC-HD02-BLK-M', stock: 15, isAvailable: true },
      { id: 'v-2-blk-l', color: 'Pitch Black', colorHex: '#0f0f10', size: 'L', sku: 'RC-HD02-BLK-L', stock: 11, isAvailable: true },
      { id: 'v-2-blk-xl', color: 'Pitch Black', colorHex: '#0f0f10', size: 'XL', sku: 'RC-HD02-BLK-XL', stock: 5, isAvailable: true },
      { id: 'v-2-blk-xxl', color: 'Pitch Black', colorHex: '#0f0f10', size: 'XXL', sku: 'RC-HD02-BLK-XXL', stock: 0, isAvailable: false },

      { id: 'v-2-gry-s', color: 'Bleached Heather Grey', colorHex: '#a8a8a4', size: 'S', sku: 'RC-HD02-GRY-S', stock: 4, isAvailable: true },
      { id: 'v-2-gry-m', color: 'Bleached Heather Grey', colorHex: '#a8a8a4', size: 'M', sku: 'RC-HD02-GRY-M', stock: 8, isAvailable: true },
      { id: 'v-2-gry-l', color: 'Bleached Heather Grey', colorHex: '#a8a8a4', size: 'L', sku: 'RC-HD02-GRY-L', stock: 4, isAvailable: true },
      { id: 'v-2-gry-xl', color: 'Bleached Heather Grey', colorHex: '#a8a8a4', size: 'XL', sku: 'RC-HD02-GRY-XL', stock: 2, isAvailable: true },
      { id: 'v-2-gry-xxl', color: 'Bleached Heather Grey', colorHex: '#a8a8a4', size: 'XXL', sku: 'RC-HD02-GRY-XXL', stock: 0, isAvailable: false },

      { id: 'v-2-bone-s', color: 'Raw Bone', colorHex: '#dfdcce', size: 'S', sku: 'RC-HD02-BONE-S', stock: 3, isAvailable: true },
      { id: 'v-2-bone-m', color: 'Raw Bone', colorHex: '#dfdcce', size: 'M', sku: 'RC-HD02-BONE-M', stock: 6, isAvailable: true },
      { id: 'v-2-bone-l', color: 'Raw Bone', colorHex: '#dfdcce', size: 'L', sku: 'RC-HD02-BONE-L', stock: 2, isAvailable: true },
      { id: 'v-2-bone-xl', color: 'Raw Bone', colorHex: '#dfdcce', size: 'XL', sku: 'RC-HD02-BONE-XL', stock: 0, isAvailable: false },
      { id: 'v-2-bone-xxl', color: 'Raw Bone', colorHex: '#dfdcce', size: 'XXL', sku: 'RC-HD02-BONE-XXL', stock: 0, isAvailable: false },
    ],
    reviews: [
      {
        id: 'rev-03',
        orderId: 'RC-10108',
        userId: 'usr-03',
        userName: 'Omar Tarek',
        rating: 5,
        title: 'Heavy as armor, fits like a dream',
        comment: 'No flimsy drawstring look. The hood stays structured and stands up by itself. Worth every pound.',
        createdAt: '2026-09-19',
        verifiedPurchase: true,
        fitFeedback: 'True to Size',
        isApproved: true,
      }
    ],
    rating: 5.0,
    reviewCount: 34,
    createdAt: '2026-09-02',
  },
  {
    id: 'prod-03',
    name: 'TACTICAL MULTI-POCKET MODULAR CARGO',
    slug: 'tactical-multi-pocket-modular-cargo',
    tagline: 'WATER-REPELLENT RIPSTOP /// ANKLE CINCH SYSTEM',
    category: 'Pants',
    collection: 'DROP 01',
    price: 1800,
    salePrice: 1550,
    isNewArrival: false,
    isBestSeller: true,
    isActive: true,
    description: 'Heavyweight nylon-cotton tactical cargo pant featuring 8 dimensional utility pockets, matte black Fidlock-style webbing straps, double knee reinforcement panels, and adjustable bungee toggles at the hems.',
    material: '70% Heavy Cotton Twill, 30% Ripstop Nylon with DWR water-resistant coating.',
    careInstructions: [
      'Machine wash cold gentle',
      'Do not use fabric softeners',
      'Tumble dry low or air dry'
    ],
    fitDetails: 'Relaxed wide leg silhouette with articulated knee darts. Fully adjustable waist and ankles.',
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: [
      { name: 'Tactical Black', hex: '#111111', code: 'BLK' },
      { name: 'Military Olive', hex: '#3a4035', code: 'OLV' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    variants: [
      { id: 'v-3-blk-s', color: 'Tactical Black', colorHex: '#111111', size: 'S', sku: 'RC-CG03-BLK-S', stock: 4, isAvailable: true },
      { id: 'v-3-blk-m', color: 'Tactical Black', colorHex: '#111111', size: 'M', sku: 'RC-CG03-BLK-M', stock: 9, isAvailable: true },
      { id: 'v-3-blk-l', color: 'Tactical Black', colorHex: '#111111', size: 'L', sku: 'RC-CG03-BLK-L', stock: 7, isAvailable: true },
      { id: 'v-3-blk-xl', color: 'Tactical Black', colorHex: '#111111', size: 'XL', sku: 'RC-CG03-BLK-XL', stock: 3, isAvailable: true },

      { id: 'v-3-olv-s', color: 'Military Olive', colorHex: '#3a4035', size: 'S', sku: 'RC-CG03-OLV-S', stock: 3, isAvailable: true },
      { id: 'v-3-olv-m', color: 'Military Olive', colorHex: '#3a4035', size: 'M', sku: 'RC-CG03-OLV-M', stock: 5, isAvailable: true },
      { id: 'v-3-olv-l', color: 'Military Olive', colorHex: '#3a4035', size: 'L', sku: 'RC-CG03-OLV-L', stock: 0, isAvailable: false },
      { id: 'v-3-olv-xl', color: 'Military Olive', colorHex: '#3a4035', size: 'XL', sku: 'RC-CG03-OLV-XL', stock: 0, isAvailable: false },
    ],
    reviews: [
      {
        id: 'rev-04',
        orderId: 'RC-10089',
        userId: 'usr-04',
        userName: 'Zeyad Nabil',
        rating: 5,
        title: 'Straps and hardware are top tier',
        comment: 'Pockets are deep enough for everything. The cinch cuffs let you stack them over boots or chunky sneakers perfectly.',
        createdAt: '2026-09-14',
        verifiedPurchase: true,
        fitFeedback: 'True to Size',
        isApproved: true,
      }
    ],
    rating: 4.8,
    reviewCount: 19,
    createdAt: '2026-08-25',
  },
  {
    id: 'prod-04',
    name: 'RECKLESS REVERSIBLE MA-1 BOMBER JACKET',
    slug: 'reckless-reversible-ma-1-bomber-jacket',
    tagline: 'THERMAL QUILTED /// REVERSIBLE SIGNAL ORANGE',
    category: 'Jackets',
    collection: 'DROP 02',
    price: 2950,
    salePrice: 2600,
    isNewArrival: true,
    isBestSeller: true,
    isActive: true,
    description: 'Heavy flight nylon outer with high-density polyfill insulation. Reverses from midnight black with tonal rubberized RECKLESS back branding to industrial high-visibility warning orange. Heavy-duty 2-way gunmetal YKK zipper with branded pull cord.',
    material: '100% Industrial Flight Nylon outer, 220g thermal poly-fill insulation, heavy knit ribbing.',
    careInstructions: [
      'Dry clean only recommended',
      'Spot clean with damp cloth'
    ],
    fitDetails: 'Cropped body with ultra-wide sleeves and exaggerated balloon silhouette.',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-man-in-a-hoodie-in-a-dark-room-42861-large.mp4',
    colors: [
      { name: 'Midnight Black / Signal Orange', hex: '#0a0a0a', code: 'BLK-ORG' },
      { name: 'Gunmetal Grey / Silver', hex: '#444448', code: 'GMTL' }
    ],
    sizes: ['M', 'L', 'XL'],
    variants: [
      { id: 'v-4-blk-m', color: 'Midnight Black / Signal Orange', colorHex: '#0a0a0a', size: 'M', sku: 'RC-BM04-BLK-M', stock: 5, isAvailable: true },
      { id: 'v-4-blk-l', color: 'Midnight Black / Signal Orange', colorHex: '#0a0a0a', size: 'L', sku: 'RC-BM04-BLK-L', stock: 7, isAvailable: true },
      { id: 'v-4-blk-xl', color: 'Midnight Black / Signal Orange', colorHex: '#0a0a0a', size: 'XL', sku: 'RC-BM04-BLK-XL', stock: 3, isAvailable: true },

      { id: 'v-4-gmtl-m', color: 'Gunmetal Grey / Silver', colorHex: '#444448', size: 'M', sku: 'RC-BM04-GMTL-M', stock: 3, isAvailable: true },
      { id: 'v-4-gmtl-l', color: 'Gunmetal Grey / Silver', colorHex: '#444448', size: 'L', sku: 'RC-BM04-GMTL-L', stock: 4, isAvailable: true },
      { id: 'v-4-gmtl-xl', color: 'Gunmetal Grey / Silver', colorHex: '#444448', size: 'XL', sku: 'RC-BM04-GMTL-XL', stock: 1, isAvailable: true },
    ],
    reviews: [
      {
        id: 'rev-05',
        orderId: 'RC-10115',
        userId: 'usr-05',
        userName: 'Marwan Hassan',
        rating: 5,
        title: 'Masterpiece jacket',
        comment: 'Reversible look means two coats in one. Very warm for winter nights in Cairo and Alexandria.',
        createdAt: '2026-09-22',
        verifiedPurchase: true,
        fitFeedback: 'Runs Large',
        isApproved: true,
      }
    ],
    rating: 5.0,
    reviewCount: 15,
    createdAt: '2026-09-10',
  },
  {
    id: 'prod-05',
    name: 'SUBVERSIVE ACID BLEACH GRAPHIC LONGSLEEVE',
    slug: 'subversive-acid-bleach-graphic-longsleeve',
    tagline: 'HAND BLEACHED /// DISTRESSED COLLAR',
    category: 'T-Shirts',
    collection: 'DROP 02',
    price: 980,
    isNewArrival: true,
    isBestSeller: false,
    isActive: true,
    description: 'Each piece undergoes a manual hand-applied chemical bleach splashing process making every shirt 1-of-1 unique. Sleeve graphics feature cyber-industrial typography and raw thumbhole cutouts.',
    material: '100% Ring-spun Heavy Cotton (280 GSM). Raw cut hem.',
    careInstructions: [
      'Wash separately on first wash',
      'Cold water only',
      'Air dry'
    ],
    fitDetails: 'Relaxed skate fit with elongated sleeves and thumb loop slits.',
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: [
      { name: 'Bleached Black Acid', hex: '#1e1a17', code: 'BLCH' },
      { name: 'Raw Natural Cream', hex: '#e8e6dc', code: 'NAT' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    variants: [
      { id: 'v-5-blch-s', color: 'Bleached Black Acid', colorHex: '#1e1a17', size: 'S', sku: 'RC-LS05-BLCH-S', stock: 4, isAvailable: true },
      { id: 'v-5-blch-m', color: 'Bleached Black Acid', colorHex: '#1e1a17', size: 'M', sku: 'RC-LS05-BLCH-M', stock: 7, isAvailable: true },
      { id: 'v-5-blch-l', color: 'Bleached Black Acid', colorHex: '#1e1a17', size: 'L', sku: 'RC-LS05-BLCH-L', stock: 5, isAvailable: true },
      { id: 'v-5-blch-xl', color: 'Bleached Black Acid', colorHex: '#1e1a17', size: 'XL', sku: 'RC-LS05-BLCH-XL', stock: 2, isAvailable: true },

      { id: 'v-5-nat-s', color: 'Raw Natural Cream', colorHex: '#e8e6dc', size: 'S', sku: 'RC-LS05-NAT-S', stock: 3, isAvailable: true },
      { id: 'v-5-nat-m', color: 'Raw Natural Cream', colorHex: '#e8e6dc', size: 'M', sku: 'RC-LS05-NAT-M', stock: 6, isAvailable: true },
      { id: 'v-5-nat-l', color: 'Raw Natural Cream', colorHex: '#e8e6dc', size: 'L', sku: 'RC-LS05-NAT-L', stock: 4, isAvailable: true },
      { id: 'v-5-nat-xl', color: 'Raw Natural Cream', colorHex: '#e8e6dc', size: 'XL', sku: 'RC-LS05-NAT-XL', stock: 0, isAvailable: false },
    ],
    reviews: [],
    rating: 4.7,
    reviewCount: 9,
    createdAt: '2026-09-12',
  },
  {
    id: 'prod-06',
    name: 'RECKLESS HEAVY INDUSTRIAL CHAIN & LOCK',
    slug: 'reckless-heavy-industrial-chain-lock',
    tagline: '925 STERLING SILVER PLATED /// CUSTOM ENGRAVED PADLOCK',
    category: 'Accessories',
    collection: 'Limited Edition',
    price: 750,
    salePrice: 650,
    isNewArrival: false,
    isBestSeller: true,
    isActive: true,
    description: 'Solid curb link stainless steel chain with heavy electroplated 925 sterling silver finish. Features an operative custom laser-etched RECKLESS padlock pendant and micro key charm.',
    material: 'Hypoallergenic 316L Stainless Steel with 925 Sterling Silver Plating. Scratch and tarnish resistant.',
    careInstructions: [
      'Avoid continuous contact with harsh perfumes and chlorinated water',
      'Wipe with included micro-suede polishing cloth'
    ],
    fitDetails: '55cm chain length with 5cm extension links.',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1611591475155-4286fa292e60?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: [
      { name: 'Silver Chrome', hex: '#d4d4d8', code: 'SLV' },
      { name: 'Smoked Ruthenium', hex: '#3f3f46', code: 'GUN' }
    ],
    sizes: ['S'], // One size
    variants: [
      { id: 'v-6-slv-s', color: 'Silver Chrome', colorHex: '#d4d4d8', size: 'S', sku: 'RC-JW06-SLV-ONESIZE', stock: 18, isAvailable: true },
      { id: 'v-6-gun-s', color: 'Smoked Ruthenium', colorHex: '#3f3f46', size: 'S', sku: 'RC-JW06-GUN-ONESIZE', stock: 9, isAvailable: true },
    ],
    reviews: [
      {
        id: 'rev-06',
        orderId: 'RC-10052',
        userId: 'usr-06',
        userName: 'Ahmed Salah',
        rating: 5,
        title: 'Heavy weight and real silver shine',
        comment: 'Doesn’t turn green on neck even with daily sweat in summer. Solid lock.',
        createdAt: '2026-09-05',
        verifiedPurchase: true,
        fitFeedback: 'True to Size',
        isApproved: true,
      }
    ],
    rating: 4.9,
    reviewCount: 42,
    createdAt: '2026-08-15',
  },
  {
    id: 'prod-07',
    name: 'DISTRESSED BALACLAVA KNIT BEANIE 2-IN-1',
    slug: 'distressed-balaclava-knit-beanie-2-in-1',
    tagline: 'CONVERTIBLE ROLL-DOWN /// RAW DISTRESSED LADDERS',
    category: 'Accessories',
    collection: 'DROP 01',
    price: 490,
    isNewArrival: true,
    isBestSeller: false,
    isActive: true,
    description: 'Ribbed acrylic-wool knit with deliberate drop-stitch laddering. Can be worn rolled up as a standard slouchy streetwear beanie or rolled down as a full balaclava with cutouts for eyes.',
    material: '70% Soft Acrylic, 30% Merino Wool blend.',
    careInstructions: [
      'Hand wash cold only',
      'Dry flat on towel'
    ],
    fitDetails: 'One size fits all with ultra-stretch ribbed structure.',
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: [
      { name: 'Onyx Black', hex: '#0a0a0a', code: 'BLK' },
      { name: 'Concrete Grey', hex: '#71717a', code: 'GRY' }
    ],
    sizes: ['S'],
    variants: [
      { id: 'v-7-blk-s', color: 'Onyx Black', colorHex: '#0a0a0a', size: 'S', sku: 'RC-BC07-BLK-ONESIZE', stock: 14, isAvailable: true },
      { id: 'v-7-gry-s', color: 'Concrete Grey', colorHex: '#71717a', size: 'S', sku: 'RC-BC07-GRY-ONESIZE', stock: 8, isAvailable: true },
    ],
    reviews: [],
    rating: 4.8,
    reviewCount: 11,
    createdAt: '2026-09-04',
  },
  {
    id: 'prod-08',
    name: 'WIDE-LEG RAW EDGE CARPENTER DENIM',
    slug: 'wide-leg-raw-edge-carpenter-denim',
    tagline: '14.5 OZ SELVEDGE RIGID DENIM /// HAMMER LOOP',
    category: 'Pants',
    collection: 'DROP 02',
    price: 1950,
    salePrice: 1750,
    isNewArrival: true,
    isBestSeller: true,
    isActive: true,
    description: 'Heavyweight 14.5 oz rigid cotton denim with custom laser whisker patterns, carpenter utility pocket, branded metal donut buttons, and raw frayed hems that stack over sneakers.',
    material: '100% Rigid Heavy Cotton Denim (14.5 oz).',
    careInstructions: [
      'Wash inside out cold to maintain indigo dye depth',
      'Hang dry'
    ],
    fitDetails: 'Super wide straight leg with high rise waist.',
    images: [
      'https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: [
      { name: 'Washed Stone Blue', hex: '#4b5563', code: 'BLU' },
      { name: 'Washed Black Asphalt', hex: '#1f2022', code: 'BLK' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    variants: [
      { id: 'v-8-blu-s', color: 'Washed Stone Blue', colorHex: '#4b5563', size: 'S', sku: 'RC-DN08-BLU-S', stock: 3, isAvailable: true },
      { id: 'v-8-blu-m', color: 'Washed Stone Blue', colorHex: '#4b5563', size: 'M', sku: 'RC-DN08-BLU-M', stock: 8, isAvailable: true },
      { id: 'v-8-blu-l', color: 'Washed Stone Blue', colorHex: '#4b5563', size: 'L', sku: 'RC-DN08-BLU-L', stock: 6, isAvailable: true },
      { id: 'v-8-blu-xl', color: 'Washed Stone Blue', colorHex: '#4b5563', size: 'XL', sku: 'RC-DN08-BLU-XL', stock: 2, isAvailable: true },

      { id: 'v-8-blk-s', color: 'Washed Black Asphalt', colorHex: '#1f2022', size: 'S', sku: 'RC-DN08-BLK-S', stock: 5, isAvailable: true },
      { id: 'v-8-blk-m', color: 'Washed Black Asphalt', colorHex: '#1f2022', size: 'M', sku: 'RC-DN08-BLK-M', stock: 10, isAvailable: true },
      { id: 'v-8-blk-l', color: 'Washed Black Asphalt', colorHex: '#1f2022', size: 'L', sku: 'RC-DN08-BLK-L', stock: 4, isAvailable: true },
      { id: 'v-8-blk-xl', color: 'Washed Black Asphalt', colorHex: '#1f2022', size: 'XL', sku: 'RC-DN08-BLK-XL', stock: 1, isAvailable: true },
    ],
    reviews: [
      {
        id: 'rev-08',
        orderId: 'RC-10023',
        userId: 'usr-08',
        userName: 'Tamer Adel',
        rating: 5,
        title: 'Perfect drape on any sneakers',
        comment: 'The denim is heavy and authentic. No cheap stretch polyester.',
        createdAt: '2026-09-08',
        verifiedPurchase: true,
        fitFeedback: 'True to Size',
        isApproved: true,
      }
    ],
    rating: 4.9,
    reviewCount: 16,
    createdAt: '2026-09-06',
  }
];
