# RECKLESS — LOUD, YOUNG, RECKLESS.

> A complete modern production-ready E-Commerce frontend for the Egyptian streetwear clothing brand **RECKLESS**.

![RECKLESS Logo](public/image/Logoo1.png)

## 🚀 Brand Identity & Design Direction
- **Vibe:** Premium heavyweight streetwear, raw, rebellious, editorial, high contrast.
- **Palette:** Deep Black (`#0a0a0a`), Off-White / Cream (`#f5f5f0`), Dark Charcoal (`#161616`), Acid Volt accents (`#d8ff00`), Crimson Red (`#e50914`).
- **Typography:** Display Headings (`Syne`, `Bebas Neue`), Tactical Mono (`Space Mono`), Clean Body (`Plus Jakarta Sans`).
- **Payment Method:** **100% Cash on Delivery (COD)** with nationwide courier delivery.

---

## ⚡ Features & Complete Architecture

### Customer Storefront (22 Views):
1. **Home:** Hero drop banner, featured categories, new drop grid, collection lookbook, brand statement, newsletter.
2. **Shop:** Multi-attribute filtering (Category, Size `S–XXL`, Colorways, Price range, In-stock only, New drops, On sale) and sorting (Newest, Price low/high, Best sellers).
3. **Product Details:** High-res image gallery, video player, boxy fit size guide (CM/Inches), real-time color + size variant stock matrix (`IN STOCK`, `LOW STOCK`, `OUT OF STOCK` validation), accordions, verified buyer reviews, and related products.
4. **Collections & Lookbook:** DROP 01, DROP 02, Summer Capsule, Winter Heavyweight, Archive.
5. **Search Results:** Live search with trending tags and autocomplete suggestions.
6. **Wishlist:** Save pieces and move to bag.
7. **Shopping Bag & Cart Drawer:** Quantity controls with max stock bounds, promo code validator (`RECKLESS10`, `DROP01`, `FREESHIP`), and free delivery progress meter.
8. **Cash on Delivery Checkout:** Egyptian governorates, city, street address, floor/apartment details, and delivery notes.
9. **Order Confirmation:** Order number (`RC-10254`), total cash due, and courier verification notice.
10. **Order Tracking:** Visual status timeline supporting all 10 stages (`Pending Confirmation`, `Confirmed`, `Preparing`, `Ready for Delivery`, `Out for Delivery`, `Delivered`, `No Answer`, `Cancelled`, `Failed Delivery`).
11. **Authentication & Account:** Login, Register, Password Recovery, Saved Delivery Locations, Order History, Notifications, and Verified Reviews.

### Admin & Operations Console:
- **Dashboard:** Revenue KPIs, COD transit pipeline, order status breakdowns, low-stock radar, and sales trend charts.
- **Order Management & CALL CUSTOMER:**
  - Phone confirmation call logger (`Confirmed`, `No Answer`, `Busy`, `Wrong Number`, `Customer Cancelled`, `Call Back Later`).
  - **Confidential Internal Notes:** Strictly restricted to admin and never exposed to customers.
  - **Call History:** Immutable timestamped ledger of all call attempts.
- **Variant Inventory Matrix:** Color + Size SKU stock matrix with 1-click increment/decrement and low-stock alerts.
- **Catalog Management:** Products, Categories, and Collections CRUD.
- **Promotions & Coupons:** Percentage and fixed discounts with usage bounds.
- **Reviews Moderation:** Approve/hide customer ratings.
- **Super Admin Governance:** Admin staff accounts, permission matrix, system settings, and security audit trail.

---

## 🛠️ Tech Stack
- **Framework:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS + Custom Brutalist Streetwear Design Tokens
- **Icons:** Lucide React
- **Architecture:** Decoupled REST Service Layer (`/services`) + State Management (`/context`)

---

## 💻 Getting Started Locally

```bash
# Clone the repository
git clone https://github.com/zeyadyasser228/Reckless_frontend.git

# Install dependencies
npm install

# Start Vite development server
npm run dev

# Build for production
npm run build
```

---

## 📜 License
RECKLESS Clothing Brand © 2026. All Rights Reserved.
