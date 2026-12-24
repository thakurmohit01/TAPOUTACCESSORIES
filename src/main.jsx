import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { VALID_CATEGORIES } from './data/seo';
import './index.css';

// Preload ONLY the active route chunk before hydrateRoot so React hydrates
// synchronously with zero #418/#423 Suspense mismatches while keeping routes code-split.
async function preloadActiveRoute(pathname) {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (clean === '/') {
    const mod = await import('./pages/Home');
    return { HomePage: mod.default };
  }
  if (clean === '/shop' || VALID_CATEGORIES.includes(clean.slice(1))) {
    const mod = await import('./pages/Shop');
    return { ShopPage: mod.default };
  }
  if (clean.startsWith('/product/')) {
    const mod = await import('./pages/ProductDetail');
    return { ProductDetailPage: mod.default };
  }
  if (clean === '/about') {
    const mod = await import('./pages/About');
    return { AboutPage: mod.default };
  }
  if (clean === '/contact') {
    const mod = await import('./pages/Contact');
    return { ContactPage: mod.default };
  }
  if (clean === '/privacy') {
    const mod = await import('./pages/Privacy');
    return { PrivacyPage: mod.default };
  }
  if (clean === '/cart') {
    const mod = await import('./pages/Cart');
    return { CartPage: mod.default };
  }
  if (clean === '/checkout') {
    const mod = await import('./pages/Checkout');
    return { CheckoutPage: mod.default };
  }
  if (clean === '/wishlist') {
    const mod = await import('./pages/Wishlist');
    return { WishlistPage: mod.default };
  }
  const mod = await import('./pages/NotFound');
  return { NotFoundPage: mod.default };
}

async function mount() {
  const rootEl = document.getElementById('root');
  const hasPrerenderedContent =
    rootEl.hasChildNodes() &&
    !rootEl.innerHTML.trim().startsWith('<!--app-html-->');

  const preloadedPages = hasPrerenderedContent
    ? await preloadActiveRoute(window.location.pathname)
    : undefined;

  const appTree = (
    <React.StrictMode>
      <HelmetProvider>
        <BrowserRouter>
          <ToastProvider>
            <WishlistProvider>
              <CartProvider>
                <App pages={preloadedPages} />
              </CartProvider>
            </WishlistProvider>
          </ToastProvider>
        </BrowserRouter>
      </HelmetProvider>
    </React.StrictMode>
  );

  if (hasPrerenderedContent) {
    ReactDOM.hydrateRoot(rootEl, appTree);
  } else {
    ReactDOM.createRoot(rootEl).render(appTree);
  }
}

mount();
