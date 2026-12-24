import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/layout/ScrollToTop';
import { OLD_SLUG_REDIRECTS, VALID_CATEGORIES } from './data/seo';

// Code-split route pages via React.lazy for smaller initial bundles
const Home = lazy(() => import('./pages/Home'));
const Shop = lazy(() => import('./pages/Shop'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Privacy = lazy(() => import('./pages/Privacy'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RouteFallback() {
  return (
    <div
      className="flex min-h-[60vh] flex-col items-center justify-center gap-3"
      role="status"
      aria-label="Loading page"
    >
      <div className="h-8 w-8 animate-spin border-2 border-steel/30 border-t-bone" />
      <span className="text-[11px] uppercase tracking-[0.25em] text-steel">
        Loading Vault...
      </span>
    </div>
  );
}

export function AppRoutes({ pages }) {
  const {
    HomePage = Home,
    ShopPage = Shop,
    ProductDetailPage = ProductDetail,
    CartPage = Cart,
    CheckoutPage = Checkout,
    WishlistPage = Wishlist,
    AboutPage = About,
    ContactPage = Contact,
    PrivacyPage = Privacy,
    NotFoundPage = NotFound,
  } = pages || {};

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/shop" element={<ShopPage />} />
      {VALID_CATEGORIES.map((cat) => (
        <Route
          key={cat}
          path={`/${cat}`}
          element={<ShopPage forcedCategory={cat} />}
        />
      ))}
      {Object.entries(OLD_SLUG_REDIRECTS).map(([oldSlug, newSlug]) => (
        <Route
          key={oldSlug}
          path={`/product/${oldSlug}`}
          element={<Navigate to={`/product/${newSlug}`} replace />}
        />
      ))}
      <Route path="/product/:slug" element={<ProductDetailPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/wishlist" element={<WishlistPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default function App({ pages } = {}) {
  return (
    <>
      <ScrollToTop />
      <Layout>
        <Suspense fallback={<RouteFallback />}>
          <AppRoutes pages={pages} />
        </Suspense>
      </Layout>
    </>
  );
}
