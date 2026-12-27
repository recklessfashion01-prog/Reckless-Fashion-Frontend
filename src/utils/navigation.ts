export interface NavigationState {
  page: string;
  params?: Record<string, any>;
}

const DEFAULT_TITLE = 'RECKLESS — LOUD. YOUNG. RECKLESS.';

const PUBLIC_PAGES = new Set([
  'home',
  'shop',
  'collections',
  'search',
  'wishlist',
  'cart',
  'checkout',
  'order-tracking',
  'login',
  'register',
  'forgot-password',
  'reset-password',
  'about',
  'about-us',
]);

/**
 * Parse the current browser URL (query string, pathname, or hash) into NavigationState.
 * Supports:
 * - /?product=<slug>  (primary — works on every static host without server rewrites)
 * - /product/<slug> or /products/<slug>
 * - /#/product/<slug>
 * - /?collection=<slug> or /collection/<slug> or /collections/<slug>
 * - /?page=shop&category=...&filter=...&sort=... or /shop
 * - /?page=search&q=... or /search?q=...
 * - /?page=order-tracking&orderId=... or /order-tracking
 * - /?page=<public-page> or /<public-page>
 */
export function parseUrlToNavState(loc: Location = window.location): NavigationState {
  const searchParams = new URLSearchParams(loc.search);

  // 1. Direct query-param product or collection links (most reliable across all hosts & social apps)
  const productParam = searchParams.get('product')?.trim();
  if (productParam) {
    return { page: 'product-detail', params: { slug: productParam } };
  }

  const collectionParam = searchParams.get('collection')?.trim();
  if (collectionParam) {
    return { page: 'collection-detail', params: { slug: collectionParam } };
  }

  // 2. Check hash-based paths (e.g. /#/product/<slug>)
  const rawHash = loc.hash?.replace(/^#/, '').trim() || '';
  if (rawHash.startsWith('/')) {
    const hashState = parsePathSegments(rawHash, searchParams);
    if (hashState) return hashState;
  }

  // 3. Check pathname-based paths (e.g. /product/<slug>, /shop)
  const pathState = parsePathSegments(loc.pathname, searchParams);
  if (pathState) return pathState;

  // 4. Generic ?page=<page> query param
  const pageParam = searchParams.get('page')?.trim().toLowerCase();
  if (pageParam && PUBLIC_PAGES.has(pageParam)) {
    return buildStateForPublicPage(pageParam, searchParams);
  }

  return { page: 'home', params: {} };
}

function parsePathSegments(
  rawPath: string,
  searchParams: URLSearchParams
): NavigationState | null {
  const [pathOnly, hashQuery] = rawPath.split('?');
  const effectiveParams = hashQuery
    ? new URLSearchParams(hashQuery)
    : searchParams;

  const segments = pathOnly
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean);

  if (segments.length === 0) return null;

  const first = segments[0].toLowerCase();

  if ((first === 'product' || first === 'products') && segments[1]) {
    return {
      page: 'product-detail',
      params: { slug: decodeURIComponent(segments[1]) },
    };
  }

  if ((first === 'collection' || first === 'collections') && segments[1]) {
    return {
      page: 'collection-detail',
      params: { slug: decodeURIComponent(segments[1]) },
    };
  }

  if (PUBLIC_PAGES.has(first)) {
    return buildStateForPublicPage(first, effectiveParams);
  }

  return null;
}

function buildStateForPublicPage(
  page: string,
  searchParams: URLSearchParams
): NavigationState {
  switch (page) {
    case 'shop': {
      const params: Record<string, any> = {};
      const category = searchParams.get('category')?.trim();
      const filter = searchParams.get('filter')?.trim();
      const sort = searchParams.get('sort')?.trim();
      if (category) params.category = category;
      if (filter) params.filter = filter;
      if (sort) params.sort = sort;
      return { page: 'shop', params };
    }
    case 'search': {
      const query = searchParams.get('q')?.trim() || searchParams.get('query')?.trim() || '';
      return { page: 'search', params: { query } };
    }
    case 'order-tracking': {
      const orderId = searchParams.get('orderId')?.trim();
      return { page: 'order-tracking', params: orderId ? { orderId } : {} };
    }
    case 'reset-password': {
      const email = searchParams.get('email')?.trim();
      const code = searchParams.get('code')?.trim();
      return {
        page: 'reset-password',
        params: { ...(email ? { email } : {}), ...(code ? { code } : {}) },
      };
    }
    case 'about-us':
      return { page: 'about', params: {} };
    default:
      return { page, params: {} };
  }
}

/**
 * Convert a NavigationState into a relative URL that works on every host
 * (uses root `/` + query params so static hosts never return 404 on deep links).
 */
export function buildUrlFromNavState(page: string, params: Record<string, any> = {}): string {
  const query = new URLSearchParams();

  switch (page) {
    case 'home':
      return '/';

    case 'product-detail':
      if (params.slug) {
        query.set('product', String(params.slug));
        return `/?${query.toString()}`;
      }
      return '/';

    case 'collection-detail':
      if (params.slug) {
        query.set('collection', String(params.slug));
        return `/?${query.toString()}`;
      }
      return '/?page=collections';

    case 'shop':
      query.set('page', 'shop');
      if (params.category && params.category !== 'all') query.set('category', String(params.category));
      if (params.filter) query.set('filter', String(params.filter));
      if (params.sort) query.set('sort', String(params.sort));
      return `/?${query.toString()}`;

    case 'search':
      query.set('page', 'search');
      if (params.query) query.set('q', String(params.query));
      return `/?${query.toString()}`;

    case 'order-tracking':
      query.set('page', 'order-tracking');
      if (params.orderId) query.set('orderId', String(params.orderId));
      return `/?${query.toString()}`;

    case 'about':
    case 'about-us':
      return '/?page=about';

    case 'collections':
    case 'wishlist':
    case 'cart':
    case 'checkout':
    case 'login':
    case 'register':
    case 'forgot-password':
      query.set('page', page);
      return `/?${query.toString()}`;

    case 'reset-password':
      query.set('page', 'reset-password');
      if (params.email) query.set('email', String(params.email));
      if (params.code) query.set('code', String(params.code));
      return `/?${query.toString()}`;

    default:
      // Auth-gated admin/customer views & ephemeral order-confirmation stay on root URL
      return '/';
  }
}

/**
 * Build a clean, shareable absolute URL for a specific product.
 */
export function getProductShareUrl(slug: string): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://www.reckless-fashion.com';
  return `${origin}${buildUrlFromNavState('product-detail', { slug })}`;
}

/**
 * Copy text to clipboard with fallback for mobile webviews / non-HTTPS contexts.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy fallback
    }
  }

  if (typeof document === 'undefined') return false;
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Share a product via Web Share API when requested & supported, falling back to copying the URL.
 */
export async function shareProduct(
  product: { name: string; slug: string; price?: number; salePrice?: number },
  options: { preferNativeShare?: boolean } = {}
): Promise<{ status: 'shared' | 'copied' | 'cancelled' | 'failed'; url: string }> {
  const url = getProductShareUrl(product.slug);

  if (
    options.preferNativeShare &&
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function'
  ) {
    const activePrice = product.salePrice || product.price;
    const text = activePrice
      ? `${product.name} — ${activePrice} EGP | RECKLESS`
      : `${product.name} | RECKLESS`;
    try {
      await navigator.share({
        title: `${product.name} — RECKLESS`,
        text,
        url,
      });
      return { status: 'shared', url };
    } catch (err: any) {
      if (err?.name === 'AbortError') {
        return { status: 'cancelled', url };
      }
      // Fall back to copying to clipboard if native share fails
    }
  }

  const copied = await copyTextToClipboard(url);
  return { status: copied ? 'copied' : 'failed', url };
}

export function resetDocumentTitle(): void {
  if (typeof document !== 'undefined') {
    document.title = DEFAULT_TITLE;
  }
}
