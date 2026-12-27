import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { StoreProvider } from './context/StoreContext';
import { OrderProvider } from './context/OrderContext';
import { InventoryProvider } from './context/InventoryContext';
import { trackPageView } from './utils/metaPixel';
import {
  NavigationState,
  buildUrlFromNavState,
  parseUrlToNavState,
} from './utils/navigation';

// Common Components
import { AnnouncementBar } from './components/common/AnnouncementBar';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { CartDrawer } from './components/common/CartDrawer';
import { QuickViewModal } from './components/common/QuickViewModal';
import { ToastContainer } from './components/common/ToastContainer';
import { WhatsAppButton } from './components/common/WhatsAppButton';

// Core Entry Pages (kept eager for instant first paint on Home & shared Product links)
import { HomePage } from './pages/customer/HomePage';
import { ProductDetailPage } from './pages/customer/ProductDetailPage';

// Lazy-loaded Customer Pages
const ShopPage = lazy(() => import('./pages/customer/ShopPage').then((m) => ({ default: m.ShopPage })));
const CollectionsPage = lazy(() => import('./pages/customer/CollectionsPage').then((m) => ({ default: m.CollectionsPage })));
const CollectionDetailPage = lazy(() => import('./pages/customer/CollectionDetailPage').then((m) => ({ default: m.CollectionDetailPage })));
const SearchResultsPage = lazy(() => import('./pages/customer/SearchResultsPage').then((m) => ({ default: m.SearchResultsPage })));
const WishlistPage = lazy(() => import('./pages/customer/WishlistPage').then((m) => ({ default: m.WishlistPage })));
const CartPage = lazy(() => import('./pages/customer/CartPage').then((m) => ({ default: m.CartPage })));
const CheckoutPage = lazy(() => import('./pages/customer/CheckoutPage').then((m) => ({ default: m.CheckoutPage })));
const OrderConfirmationPage = lazy(() => import('./pages/customer/OrderConfirmationPage').then((m) => ({ default: m.OrderConfirmationPage })));
const OrderTrackingPage = lazy(() => import('./pages/customer/OrderTrackingPage').then((m) => ({ default: m.OrderTrackingPage })));
const LoginPage = lazy(() => import('./pages/customer/LoginPage').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('./pages/customer/RegisterPage').then((m) => ({ default: m.RegisterPage })));
const ForgotPasswordPage = lazy(() => import('./pages/customer/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage })));
const ResetPasswordPage = lazy(() => import('./pages/customer/ResetPasswordPage').then((m) => ({ default: m.ResetPasswordPage })));
const CustomerDashboardPage = lazy(() => import('./pages/customer/CustomerDashboardPage').then((m) => ({ default: m.CustomerDashboardPage })));
const CustomerProfilePage = lazy(() => import('./pages/customer/CustomerProfilePage').then((m) => ({ default: m.CustomerProfilePage })));
const CustomerAddressesPage = lazy(() => import('./pages/customer/CustomerAddressesPage').then((m) => ({ default: m.CustomerAddressesPage })));
const CustomerOrdersPage = lazy(() => import('./pages/customer/CustomerOrdersPage').then((m) => ({ default: m.CustomerOrdersPage })));
const CustomerOrderDetailPage = lazy(() => import('./pages/customer/CustomerOrderDetailPage').then((m) => ({ default: m.CustomerOrderDetailPage })));
const CustomerNotificationsPage = lazy(() => import('./pages/customer/CustomerNotificationsPage').then((m) => ({ default: m.CustomerNotificationsPage })));
const CustomerReviewsPage = lazy(() => import('./pages/customer/CustomerReviewsPage').then((m) => ({ default: m.CustomerReviewsPage })));
const AboutUsPage = lazy(() => import('./pages/customer/AboutUsPage').then((m) => ({ default: m.AboutUsPage })));

// Lazy-loaded Admin Pages (never downloaded by regular shoppers)
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })));
const AdminOrdersPage = lazy(() => import('./pages/admin/AdminOrdersPage').then((m) => ({ default: m.AdminOrdersPage })));
const AdminOrderDetailPage = lazy(() => import('./pages/admin/AdminOrderDetailPage').then((m) => ({ default: m.AdminOrderDetailPage })));
const AdminProductsPage = lazy(() => import('./pages/admin/AdminProductsPage').then((m) => ({ default: m.AdminProductsPage })));
const AdminInventoryPage = lazy(() => import('./pages/admin/AdminInventoryPage').then((m) => ({ default: m.AdminInventoryPage })));
const AdminCategoriesPage = lazy(() => import('./pages/admin/AdminCategoriesPage').then((m) => ({ default: m.AdminCategoriesPage })));
const AdminCollectionsPage = lazy(() => import('./pages/admin/AdminCollectionsPage').then((m) => ({ default: m.AdminCollectionsPage })));
const AdminCouponsPage = lazy(() => import('./pages/admin/AdminCouponsPage').then((m) => ({ default: m.AdminCouponsPage })));
const AdminReviewsPage = lazy(() => import('./pages/admin/AdminReviewsPage').then((m) => ({ default: m.AdminReviewsPage })));
const AdminCustomersPage = lazy(() => import('./pages/admin/AdminCustomersPage').then((m) => ({ default: m.AdminCustomersPage })));
const AdminNotificationsPage = lazy(() => import('./pages/admin/AdminNotificationsPage').then((m) => ({ default: m.AdminNotificationsPage })));
const AdminReportsPage = lazy(() => import('./pages/admin/AdminReportsPage').then((m) => ({ default: m.AdminReportsPage })));
const AdminProductInterestPage = lazy(() => import('./pages/admin/AdminProductInterestPage').then((m) => ({ default: m.AdminProductInterestPage })));
const SuperAdminPage = lazy(() => import('./pages/admin/SuperAdminPage').then((m) => ({ default: m.SuperAdminPage })));

const PageLoader: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 py-24 text-center font-mono">
    <div className="inline-flex items-center gap-2 text-xs text-reckless-muted uppercase tracking-widest">
      <span className="w-2 h-2 rounded-full bg-reckless-acid animate-ping" />
      <span>LOADING...</span>
    </div>
  </div>
);

const MainApp: React.FC = () => {
  const [navState, setNavState] = useState<NavigationState>(() => parseUrlToNavState());
  const { user, isAdmin } = useAuth();

  const navigate = (page: string, params: any = {}) => {
    const nextUrl = buildUrlFromNavState(page, params);
    const currentUrl = `${window.location.pathname}${window.location.search}`;
    const isAuthGatedOrEphemeral =
      page.startsWith('admin') ||
      page.startsWith('customer-') ||
      page === 'order-confirmation';

    if (isAuthGatedOrEphemeral) {
      if (currentUrl !== nextUrl) {
        window.history.replaceState({ page, params }, '', nextUrl);
      }
    } else if (currentUrl !== nextUrl) {
      window.history.pushState({ page, params }, '', nextUrl);
    }

    setNavState({ page, params });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sync browser Back / Forward navigation with app state
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state && typeof event.state.page === 'string') {
        setNavState({
          page: event.state.page,
          params: event.state.params || {},
        });
      } else {
        setNavState(parseUrlToNavState());
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const currentPage = navState.page;
  const params = navState.params || {};
  const isAdminView = currentPage.startsWith('admin');
  const isInitialPageLoadRef = useRef(true);

  // Track Meta Pixel PageView on client-side customer route transitions
  useEffect(() => {
    if (isInitialPageLoadRef.current) {
      isInitialPageLoadRef.current = false;
      return;
    }
    if (!isAdminView) {
      trackPageView();
    }
  }, [currentPage, isAdminView, params.slug, params.category, params.query]);

  // Automatic redirect guard when logging out or unauthenticated
  useEffect(() => {
    if (currentPage.startsWith('admin') && !isAdmin) {
      navigate('home');
    }
    if (currentPage.startsWith('customer-') && !user) {
      navigate('home');
    }
  }, [user, isAdmin, currentPage]);

  // Render current view
  const renderCurrentView = () => {
    switch (currentPage) {
      // Customer Storefront
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'shop':
        return (
          <ShopPage
            onNavigate={navigate}
            initialCategory={params.category}
            initialFilter={params.filter}
            initialSort={params.sort}
          />
        );
      case 'product-detail':
        return <ProductDetailPage slug={params.slug || 'reckless-archive-oversized-heavy-tee'} onNavigate={navigate} />;
      case 'collections':
        return <CollectionsPage onNavigate={navigate} />;
      case 'collection-detail':
        return <CollectionDetailPage slug={params.slug || 'drop-01'} onNavigate={navigate} />;
      case 'search':
        return <SearchResultsPage query={params.query || ''} onNavigate={navigate} />;
      case 'wishlist':
        return <WishlistPage onNavigate={navigate} />;
      case 'cart':
        return <CartPage onNavigate={navigate} />;
      case 'checkout':
        return <CheckoutPage onNavigate={navigate} />;
      case 'order-confirmation':
        return <OrderConfirmationPage orderId={params.orderId} order={params.order} onNavigate={navigate} />;
      case 'order-tracking':
        return <OrderTrackingPage initialOrderId={params.orderId} onNavigate={navigate} />;
      case 'login':
        return <LoginPage onNavigate={navigate} />;
      case 'register':
        return <RegisterPage onNavigate={navigate} />;
      case 'forgot-password':
        return <ForgotPasswordPage onNavigate={navigate} />;
      case 'reset-password':
        return <ResetPasswordPage email={params.email} code={params.code} onNavigate={navigate} />;
      case 'customer-dashboard':
        return <CustomerDashboardPage onNavigate={navigate} />;
      case 'customer-profile':
        return <CustomerProfilePage onNavigate={navigate} />;
      case 'customer-addresses':
        return <CustomerAddressesPage onNavigate={navigate} />;
      case 'customer-orders':
        return <CustomerOrdersPage onNavigate={navigate} />;
      case 'customer-order-detail':
        return <CustomerOrderDetailPage orderId={params.orderId || 'RC-10254'} onNavigate={navigate} />;
      case 'customer-notifications':
        return <CustomerNotificationsPage onNavigate={navigate} />;
      case 'customer-reviews':
        return <CustomerReviewsPage onNavigate={navigate} />;
      case 'about':
      case 'about-us':
        return <AboutUsPage onNavigate={navigate} />;

      // Admin Console
      case 'admin-dashboard':
        return <AdminDashboardPage onNavigate={navigate} />;
      case 'admin-orders':
        return <AdminOrdersPage onNavigate={navigate} />;
      case 'admin-order-detail':
        return <AdminOrderDetailPage orderId={params.orderId || 'RC-10254'} onNavigate={navigate} />;
      case 'admin-products':
        return <AdminProductsPage onNavigate={navigate} initialAction={params.action} />;
      case 'admin-product-interest':
        return <AdminProductInterestPage onNavigate={navigate} />;
      case 'admin-inventory':
        return <AdminInventoryPage onNavigate={navigate} />;
      case 'admin-categories':
        return <AdminCategoriesPage onNavigate={navigate} />;
      case 'admin-collections':
        return <AdminCollectionsPage onNavigate={navigate} />;
      case 'admin-coupons':
        return <AdminCouponsPage onNavigate={navigate} />;
      case 'admin-reviews':
        return <AdminReviewsPage onNavigate={navigate} />;
      case 'admin-customers':
        return <AdminCustomersPage onNavigate={navigate} />;
      case 'admin-notifications':
        return <AdminNotificationsPage onNavigate={navigate} />;
      case 'admin-reports':
        return <AdminReportsPage onNavigate={navigate} />;
      case 'admin-super':
        return <SuperAdminPage onNavigate={navigate} />;

      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-reckless-black text-reckless-offwhite selection:bg-white selection:text-black">
      {/* If in customer view, render announcement bar & navbar */}
      {!isAdminView && (
        <>
          <AnnouncementBar />
          <Navbar onNavigate={navigate} currentPage={currentPage} />
        </>
      )}

      {/* Main Viewport */}
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>{renderCurrentView()}</Suspense>
      </main>

      {/* If in customer view, render footer */}
      {!isAdminView && <Footer onNavigate={navigate} />}

      {/* Global Slide-over Bag Drawer */}
      <CartDrawer onNavigate={navigate} />

      {/* Global Quick View Modal */}
      <QuickViewModal onNavigate={navigate} />

      {/* Global Toast Alert Notifications */}
      <ToastContainer />

      {/* Floating WhatsApp Support Assistant */}
      <WhatsAppButton />
    </div>
  );
};

export function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <InventoryProvider>
          <OrderProvider>
            <MainApp />
          </OrderProvider>
        </InventoryProvider>
      </StoreProvider>
    </AuthProvider>
  );
}

export default App;
