/**
 * RECKLESS STREETWEAR - EXCEL & FINANCIAL LEDGER EXPORT SUITE
 * Universal, high-fidelity spreadsheet generator for:
 * 1. Customers CRM & Lifetime Value
 * 2. Orders & Courier Logistics Fulfillment
 * 3. Money Flows & Cash-on-Delivery (COD) Financial Ledger
 * 4. Product Inventory & SKU Matrix
 * 5. Coupon Performance & Marketing ROI
 */

import { Order } from '../types/order';
import { Product } from '../types/product';
import { Coupon } from '../types/coupon';

/** Helper to escape and format values for CSV */
function escapeCsvCell(value: any, preserveLeadingZero: boolean = false): string {
  if (value === null || value === undefined) return '""';
  let str = String(value).trim();

  // If it's a phone number or numeric code with leading zero, format as Excel formula string ="01..."
  if (preserveLeadingZero && str.startsWith('0') && str.length > 1) {
    return `="""${str.replace(/"/g, '""""')}"""`;
  }

  // If the cell contains quotes, commas, or newlines, enclose in quotes and double internal quotes
  if (str.includes('"') || str.includes(',') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return `"${str}"`;
}

/** Triggers browser download of a CSV or Excel file */
export function downloadFile(content: string, filename: string, mimeType: string = 'text/csv;charset=utf-8;') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * 1. EXTRACT CUSTOMERS EXCEL SHEET
 */
export function exportCustomersToExcel(orders: Order[], customFilename?: string) {
  const customersMap: { [key: string]: any } = {};

  orders.forEach((o) => {
    const key = o.customerPhone || o.customerEmail || o.id;
    if (!customersMap[key]) {
      const isVerified = o.internalNotes?.some(
        (n) => n.includes('verified & updated by Admin') || n.includes('Contact information updated')
      );

      customersMap[key] = {
        name: o.customerName,
        phone: o.customerPhone,
        secondaryPhone: o.shippingAddress.secondaryPhone || '',
        email: o.customerEmail || 'N/A',
        governorate: o.shippingAddress.governorate,
        city: o.shippingAddress.city,
        fullAddress: o.shippingAddress.fullAddress,
        apartmentFloor: o.shippingAddress.apartmentFloor || '',
        firstOrderDate: o.createdAt,
        lastOrderDate: o.createdAt,
        totalOrders: 0,
        completedOrders: 0,
        failedOrders: 0,
        totalSpent: 0,
        isVerifiedByAdmin: isVerified,
        notes: o.customerNotes || o.shippingAddress.notes || '',
      };
    }

    const c = customersMap[key];
    c.totalOrders += 1;
    if (new Date(o.createdAt) > new Date(c.lastOrderDate)) {
      c.lastOrderDate = o.createdAt;
    }
    if (o.orderStatus !== 'Cancelled') {
      c.totalSpent += o.total;
    }
    if (o.orderStatus === 'Delivered' || o.orderStatus === 'Payment Collected') {
      c.completedOrders += 1;
    }
    if (o.orderStatus === 'Cancelled' || o.orderStatus === 'Failed Delivery' || o.orderStatus === 'No Answer') {
      c.failedOrders += 1;
    }
  });

  const customerRows = Object.values(customersMap);

  const headers = [
    'Customer Name',
    'Primary Phone',
    'Secondary Phone',
    'Email Address',
    'Governorate',
    'City / Zone',
    'Street Address & Floor',
    'Total Orders',
    'Completed (Delivered)',
    'Failed / Cancelled',
    'Delivery Success Rate (%)',
    'Total Spent (EGP)',
    'Average Order Value (EGP)',
    'Customer VIP Tier',
    'Verified by Admin',
    'First Order Date',
    'Last Active Date',
  ];

  const rows = customerRows.map((c) => {
    const successRate = c.totalOrders > 0 ? Math.round((c.completedOrders / c.totalOrders) * 100) : 0;
    const aov = c.totalOrders > 0 ? Math.round(c.totalSpent / c.totalOrders) : 0;
    let tier = 'New Customer';
    if (c.totalSpent >= 4000 || c.totalOrders >= 3) tier = 'VIP Black Tier';
    else if (c.totalSpent >= 2000 || c.totalOrders >= 2) tier = 'Frequent Buyer';
    else if (c.failedOrders >= 2 && c.completedOrders === 0) tier = 'High COD Risk';

    return [
      escapeCsvCell(c.name),
      escapeCsvCell(c.phone, true),
      escapeCsvCell(c.secondaryPhone, true),
      escapeCsvCell(c.email),
      escapeCsvCell(c.governorate),
      escapeCsvCell(c.city),
      escapeCsvCell(`${c.fullAddress} ${c.apartmentFloor ? `(Floor/Apt: ${c.apartmentFloor})` : ''}`.trim()),
      escapeCsvCell(c.totalOrders),
      escapeCsvCell(c.completedOrders),
      escapeCsvCell(c.failedOrders),
      escapeCsvCell(`${successRate}%`),
      escapeCsvCell(c.totalSpent),
      escapeCsvCell(aov),
      escapeCsvCell(tier),
      escapeCsvCell(c.isVerifiedByAdmin ? 'YES (Verified)' : 'Pending Verification'),
      escapeCsvCell(c.firstOrderDate),
      escapeCsvCell(c.lastOrderDate),
    ].join(',');
  });

  // UTF-8 BOM for Microsoft Excel compatibility
  const csvContent = '\uFEFF' + [headers.map((h) => escapeCsvCell(h)).join(','), ...rows].join('\r\n');
  const dateStr = new Date().toISOString().split('T')[0];
  const filename = customFilename || `RECKLESS_CUSTOMERS_EXPORT_${dateStr}.csv`;

  downloadFile(csvContent, filename);
}

/**
 * 2. EXTRACT ORDERS MASTER EXCEL SHEET
 */
export function exportOrdersToExcel(orders: Order[], customFilename?: string) {
  const headers = [
    'Order ID',
    'Order Date',
    'Customer Name',
    'Primary Phone',
    'Secondary Phone',
    'Customer Email',
    'Governorate',
    'City',
    'Full Delivery Address',
    'Order Status',
    'Payment Method',
    'Payment Status',
    'Items Quantity',
    'Items Detailed List',
    'Subtotal (EGP)',
    'Coupon Code Applied',
    'Discount Amount (EGP)',
    'Shipping Fee (EGP)',
    'Total COD to Collect (EGP)',
    'Customer Notes',
    'Admin / Confirmation Notes',
  ];

  const rows = orders.map((o) => {
    const itemsSummary = o.items
      .map((item) => `${item.quantity}x ${item.productName} [${item.color} - ${item.size}] @ ${item.unitPrice} EGP`)
      .join(' | ');

    const notesSummary = (o.internalNotes || []).join(' // ');

    return [
      escapeCsvCell(o.id),
      escapeCsvCell(o.createdAt),
      escapeCsvCell(o.customerName),
      escapeCsvCell(o.customerPhone, true),
      escapeCsvCell(o.shippingAddress.secondaryPhone || '', true),
      escapeCsvCell(o.customerEmail || 'N/A'),
      escapeCsvCell(o.shippingAddress.governorate),
      escapeCsvCell(o.shippingAddress.city),
      escapeCsvCell(`${o.shippingAddress.fullAddress} ${o.shippingAddress.apartmentFloor ? `(${o.shippingAddress.apartmentFloor})` : ''}`.trim()),
      escapeCsvCell(o.orderStatus),
      escapeCsvCell(o.paymentMethod || 'Cash on Delivery'),
      escapeCsvCell(o.paymentStatus),
      escapeCsvCell(o.items.reduce((s, i) => s + i.quantity, 0)),
      escapeCsvCell(itemsSummary),
      escapeCsvCell(o.subtotal),
      escapeCsvCell(o.couponCode || 'NONE'),
      escapeCsvCell(o.discountAmount),
      escapeCsvCell(o.shippingFee),
      escapeCsvCell(o.total),
      escapeCsvCell(o.customerNotes || o.shippingAddress.notes || ''),
      escapeCsvCell(notesSummary),
    ].join(',');
  });

  const csvContent = '\uFEFF' + [headers.map((h) => escapeCsvCell(h)).join(','), ...rows].join('\r\n');
  const dateStr = new Date().toISOString().split('T')[0];
  const filename = customFilename || `RECKLESS_ORDERS_EXPORT_${dateStr}.csv`;

  downloadFile(csvContent, filename);
}

/**
 * 3. EXTRACT MONEY FLOWS & CASH FLOW LEDGER EXCEL SHEET
 */
export function exportMoneyFlowsToExcel(orders: Order[], customFilename?: string) {
  const headers = [
    'Transaction Date',
    'Order Ref',
    'Financial Classification',
    'Cash Status',
    'Gross Merchandise Value (EGP)',
    'Promo / Coupon Discount (EGP)',
    'Shipping Fee Component (EGP)',
    'Net Collectible COD Cash (EGP)',
    'Flow Direction',
    'Customer Name',
    'Governorate',
    'Courier Delivery Status',
  ];

  const rows = orders.map((o) => {
    let classification = 'Pending Confirmation COD';
    let flowDirection = 'Expected Inflow';
    let cashStatus = o.paymentStatus as string;

    if (o.orderStatus === 'Delivered' || o.orderStatus === 'Payment Collected' || o.paymentStatus === 'Collected') {
      classification = 'Realized Net Cash Revenue (COD Collected)';
      flowDirection = 'Cash Inflow (Realized)';
      cashStatus = 'Collected & Deposited';
    } else if (o.orderStatus === 'Out for Delivery' || o.orderStatus === 'Ready for Delivery' || o.orderStatus === 'Preparing') {
      classification = 'Courier Pipeline In-Transit (Pending Courier Remittance)';
      flowDirection = 'Pending Courier Deposit';
      cashStatus = 'In Transit with Courier';
    } else if (o.orderStatus === 'Cancelled' || o.orderStatus === 'Failed Delivery') {
      classification = 'Void / Uncollected COD Revenue';
      flowDirection = 'Zero / Reversed';
      cashStatus = 'Uncollected';
    }

    return [
      escapeCsvCell(o.createdAt),
      escapeCsvCell(o.id),
      escapeCsvCell(classification),
      escapeCsvCell(cashStatus),
      escapeCsvCell(o.subtotal),
      escapeCsvCell(o.discountAmount > 0 ? `-${o.discountAmount}` : '0'),
      escapeCsvCell(o.shippingFee),
      escapeCsvCell(o.orderStatus === 'Cancelled' ? 0 : o.total),
      escapeCsvCell(flowDirection),
      escapeCsvCell(o.customerName),
      escapeCsvCell(o.shippingAddress.governorate),
      escapeCsvCell(o.orderStatus),
    ].join(',');
  });

  // Calculate totals summary row
  const totalGMV = orders.reduce((s, o) => s + o.subtotal, 0);
  const totalDiscounts = orders.reduce((s, o) => s + o.discountAmount, 0);
  const totalShipping = orders.reduce((s, o) => s + o.shippingFee, 0);
  const totalRealizedCash = orders
    .filter((o) => o.paymentStatus === 'Collected' || o.orderStatus === 'Delivered' || o.orderStatus === 'Payment Collected')
    .reduce((s, o) => s + o.total, 0);
  const totalPendingCash = orders
    .filter((o) => o.paymentStatus === 'Pending Collection' && o.orderStatus !== 'Cancelled' && o.orderStatus !== 'Failed Delivery')
    .reduce((s, o) => s + o.total, 0);

  const summaryRows = [
    '',
    [
      escapeCsvCell('--- SUMMARY TOTALS ---'),
      escapeCsvCell(''),
      escapeCsvCell('TOTAL REALIZED COD CASH:'),
      escapeCsvCell(`${totalRealizedCash} EGP`),
      escapeCsvCell(totalGMV),
      escapeCsvCell(`-${totalDiscounts}`),
      escapeCsvCell(totalShipping),
      escapeCsvCell(totalRealizedCash),
      escapeCsvCell(`PENDING PIPELINE: ${totalPendingCash} EGP`),
      escapeCsvCell(''),
      escapeCsvCell(''),
      escapeCsvCell(''),
    ].join(','),
  ];

  const csvContent =
    '\uFEFF' +
    [headers.map((h) => escapeCsvCell(h)).join(','), ...rows, ...summaryRows].join('\r\n');
  const dateStr = new Date().toISOString().split('T')[0];
  const filename = customFilename || `RECKLESS_MONEY_FLOWS_EXPORT_${dateStr}.csv`;

  downloadFile(csvContent, filename);
}

/**
 * 4. EXTRACT INVENTORY STOCK & SKU MATRIX EXCEL SHEET
 */
export function exportInventoryToExcel(products: Product[], customFilename?: string) {
  const headers = [
    'Product Name',
    'Category',
    'Collection',
    'Colorway',
    'Size',
    'SKU',
    'Stock Units On Hand',
    'Stock Status',
    'Regular Price (EGP)',
    'Sale Price (EGP)',
    'Discount %',
    'Unit Value (EGP)',
    'Total Stock Asset Valuation (EGP)',
    'Active in Catalog',
  ];

  const rows: string[] = [];

  products.forEach((p) => {
    const effectivePrice = p.salePrice || p.price;
    const discount = p.salePrice && p.salePrice < p.price
      ? Math.round(((p.price - p.salePrice) / p.price) * 100)
      : 0;

    p.variants.forEach((v) => {
      let status = 'In Stock';
      if (v.stock === 0) status = 'SOLD OUT (Out of Stock)';
      else if (v.stock <= 4) status = `LOW STOCK ALERT (${v.stock} left)`;

      const variantPrice = v.priceOverride || effectivePrice;
      const totalAssetVal = v.stock * variantPrice;

      rows.push(
        [
          escapeCsvCell(p.name),
          escapeCsvCell(p.category),
          escapeCsvCell(p.collection),
          escapeCsvCell(v.color),
          escapeCsvCell(v.size),
          escapeCsvCell(v.sku),
          escapeCsvCell(v.stock),
          escapeCsvCell(status),
          escapeCsvCell(p.price),
          escapeCsvCell(p.salePrice || 'N/A'),
          escapeCsvCell(discount > 0 ? `${discount}%` : '0%'),
          escapeCsvCell(variantPrice),
          escapeCsvCell(totalAssetVal),
          escapeCsvCell(p.isActive && v.isAvailable ? 'YES' : 'NO'),
        ].join(',')
      );
    });
  });

  const csvContent = '\uFEFF' + [headers.map((h) => escapeCsvCell(h)).join(','), ...rows].join('\r\n');
  const dateStr = new Date().toISOString().split('T')[0];
  const filename = customFilename || `RECKLESS_INVENTORY_STOCK_EXPORT_${dateStr}.csv`;

  downloadFile(csvContent, filename);
}

/**
 * 5. EXTRACT COUPONS & PROMOTIONAL AUDIT EXCEL SHEET
 */
export function exportCouponsToExcel(coupons: Coupon[], orders: Order[], customFilename?: string) {
  const headers = [
    'Coupon Code',
    'Discount Type',
    'Discount Value',
    'Min Order Amount (EGP)',
    'Scope',
    'Current Usage Count',
    'Max Usage Limit',
    'Expiration Date',
    'Status',
    'Total Discounts Generated (EGP)',
    'Total Attributed Sales Revenue (EGP)',
  ];

  const rows = coupons.map((c) => {
    const attributedOrders = orders.filter(
      (o) => o.couponCode?.toUpperCase() === c.code.toUpperCase()
    );
    const totalDiscountGiven = attributedOrders.reduce((s, o) => s + o.discountAmount, 0);
    const totalSalesGen = attributedOrders.reduce((s, o) => s + o.total, 0);

    return [
      escapeCsvCell(c.code),
      escapeCsvCell(c.discountType === 'percentage' ? 'Percentage (%)' : 'Fixed Amount (EGP)'),
      escapeCsvCell(c.discountType === 'percentage' ? `${c.discountValue}%` : `${c.discountValue} EGP`),
      escapeCsvCell(c.minOrderAmount ? `${c.minOrderAmount} EGP` : '0 EGP'),
      escapeCsvCell(c.scope),
      escapeCsvCell(c.currentUsageCount),
      escapeCsvCell(c.maxUsageLimit || 'Unlimited'),
      escapeCsvCell(c.expirationDate || 'No Expiry'),
      escapeCsvCell(c.isActive ? 'ACTIVE' : 'INACTIVE / EXPIRED'),
      escapeCsvCell(totalDiscountGiven),
      escapeCsvCell(totalSalesGen),
    ].join(',');
  });

  const csvContent = '\uFEFF' + [headers.map((h) => escapeCsvCell(h)).join(','), ...rows].join('\r\n');
  const dateStr = new Date().toISOString().split('T')[0];
  const filename = customFilename || `RECKLESS_COUPONS_PERFORMANCE_${dateStr}.csv`;

  downloadFile(csvContent, filename);
}
