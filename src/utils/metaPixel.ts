// Meta Pixel e-commerce event tracking helper for RECKLESS Storefront

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

const DEFAULT_CURRENCY = 'EGP';

function trackStandardEvent(eventName: string, params?: Record<string, unknown>): void {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
    return;
  }
  try {
    if (params) {
      window.fbq('track', eventName, params);
    } else {
      window.fbq('track', eventName);
    }
  } catch {
    // Ignore tracking errors (e.g. blocked by browser privacy extensions)
  }
}

export function trackPageView(): void {
  trackStandardEvent('PageView');
}

export function trackViewContent(product: {
  id: string;
  name: string;
  category?: string;
  price: number;
  salePrice?: number;
}): void {
  const value = product.salePrice || product.price;
  trackStandardEvent('ViewContent', {
    content_ids: [product.id],
    content_name: product.name,
    ...(product.category ? { content_category: product.category } : {}),
    content_type: 'product',
    value,
    currency: DEFAULT_CURRENCY,
  });
}

export function trackAddToCart(item: {
  productId: string;
  productName: string;
  category?: string;
  unitPrice: number;
  quantity: number;
}): void {
  trackStandardEvent('AddToCart', {
    content_ids: [item.productId],
    content_name: item.productName,
    ...(item.category ? { content_category: item.category } : {}),
    content_type: 'product',
    contents: [
      {
        id: item.productId,
        quantity: item.quantity,
        item_price: item.unitPrice,
      },
    ],
    value: item.unitPrice * item.quantity,
    currency: DEFAULT_CURRENCY,
  });
}

export function trackAddToWishlist(
  productId: string,
  details?: {
    name?: string;
    category?: string;
    price?: number;
  }
): void {
  trackStandardEvent('AddToWishlist', {
    content_ids: [productId],
    content_type: 'product',
    ...(details?.name ? { content_name: details.name } : {}),
    ...(details?.category ? { content_category: details.category } : {}),
    ...(typeof details?.price === 'number'
      ? { value: details.price, currency: DEFAULT_CURRENCY }
      : {}),
  });
}

export function trackInitiateCheckout(
  cart: Array<{
    productId: string;
    quantity: number;
    price: number;
    salePrice?: number;
  }>,
  totalValue: number
): void {
  trackStandardEvent('InitiateCheckout', {
    content_ids: cart.map((item) => item.productId),
    content_type: 'product',
    contents: cart.map((item) => ({
      id: item.productId,
      quantity: item.quantity,
      item_price: item.salePrice || item.price,
    })),
    num_items: cart.reduce((sum, item) => sum + item.quantity, 0),
    value: totalValue,
    currency: DEFAULT_CURRENCY,
  });
}

export function trackPurchase(order: {
  orderId?: string;
  items: Array<{
    productId: string;
    quantity: number;
    unitPrice: number;
  }>;
  total: number;
}): void {
  trackStandardEvent('Purchase', {
    content_ids: order.items.map((item) => item.productId),
    content_type: 'product',
    contents: order.items.map((item) => ({
      id: item.productId,
      quantity: item.quantity,
      item_price: item.unitPrice,
    })),
    num_items: order.items.reduce((sum, item) => sum + item.quantity, 0),
    value: order.total,
    currency: DEFAULT_CURRENCY,
    ...(order.orderId ? { order_id: order.orderId } : {}),
  });
}

export function trackSearch(searchString: string, resultIds?: string[]): void {
  const trimmed = searchString.trim();
  if (!trimmed) return;
  trackStandardEvent('Search', {
    search_string: trimmed,
    ...(resultIds && resultIds.length > 0
      ? { content_ids: resultIds.slice(0, 20), content_type: 'product' }
      : {}),
  });
}
