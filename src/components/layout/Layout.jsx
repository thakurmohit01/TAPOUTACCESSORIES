import { Suspense, lazy } from 'react';
import AnnouncementBar from './AnnouncementBar';
import Navbar from './Navbar';
import Footer from './Footer';
import ToastContainer from '../ui/Toast';
import { useCart } from '../../context/CartContext';

const CartDrawer = lazy(() => import('../cart/CartDrawer'));
const SearchOverlay = lazy(() => import('./SearchOverlay'));

export default function Layout({ children }) {
  const { isCartOpen, isSearchOpen } = useCart();

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-ink text-bone">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-bone"
      >
        Skip to main content
      </a>
      <AnnouncementBar />
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      {isCartOpen && (
        <Suspense fallback={null}>
          <CartDrawer />
        </Suspense>
      )}
      {isSearchOpen && (
        <Suspense fallback={null}>
          <SearchOverlay />
        </Suspense>
      )}
      <ToastContainer />
    </div>
  );
}
