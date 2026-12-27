import React, { useState, useEffect, useRef } from 'react';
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

// Customer Pages
import { HomePage } from './pages/customer/HomePage';
import { ShopPage } from './pages/customer/ShopPage';
import { ProductDetailPage } from './pages/customer/ProductDetailPage';
import { CollectionsPage } from './pages/customer/CollectionsPage';
import { CollectionDetailPage } from './pages/customer/CollectionDetailPage';
import { SearchResultsPage } from './pages/customer/SearchResultsPage';
import { WishlistPage } from './pages/customer/WishlistPage';
import { CartPage } from './pages/customer/CartPage';
import { CheckoutPage } from './pages/customer/CheckoutPage';
import { OrderConfirmationPage } from './pages/customer/OrderConfirmationPage';
import { OrderTrackingPage } from './pages/customer/OrderTrackingPage';
import { LoginPage } from './pages/customer/LoginPage';
import { RegisterPage } from './pages/customer/RegisterPage';
import { ForgotPasswordPage } from './pages/customer/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/customer/ResetPasswordPage';
import { CustomerDashboardPage } from './pages/customer/CustomerDashboardPage';
import { CustomerProfilePage } from './pages/customer/CustomerProfilePage';
import { CustomerAddressesPage } from './pages/customer/CustomerAddressesPage';
import { CustomerOrdersPage } from './pages/customer/CustomerOrdersPage';
import { CustomerOrderDetailPage } from './pages/customer/CustomerOrderDetailPage';
import { CustomerNotificationsPage } from './pages/customer/CustomerNotificationsPage';
import { CustomerReviewsPage } from './pages/customer/CustomerReviewsPage';
import { AboutUsPage } from './pages/customer/AboutUsPage';

// Admin Pages
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminOrderDetailPage } from './pages/admin/AdminOrderDetailPage';
import { AdminProductsPage } from './pages/admin/AdminProductsPage';
import { AdminInventoryPage } from './pages/admin/AdminInventoryPage';
import { AdminCategoriesPage } from './pages/admin/AdminCategoriesPage';
import { AdminCollectionsPage } from './pages/admin/AdminCollectionsPage';
import { AdminCouponsPage } from './pages/admin/AdminCouponsPage';
import { AdminReviewsPage } from './pages/admin/AdminReviewsPage';
import { AdminCustomersPage } from './pages/admin/AdminCustomersPage';
import { AdminNotificationsPage } from './pages/admin/AdminNotificationsPage';
import { AdminReportsPage } from './pages/admin/AdminReportsPage';
import { AdminProductInterestPage } from './pages/admin/AdminProductInterestPage';
import { SuperAdminPage } from './pages/admin/SuperAdminPage';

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
      <main className="flex-1">{renderCurrentView()}</main>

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
