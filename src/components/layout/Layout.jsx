import AnnouncementBar from './AnnouncementBar';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from '../cart/CartDrawer';
import SearchOverlay from './SearchOverlay';
import ToastContainer from '../ui/Toast';

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-ink text-bone">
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
      <CartDrawer />
      <SearchOverlay />
      <ToastContainer />
    </div>
  );
}
