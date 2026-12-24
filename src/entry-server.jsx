import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { products } from './data/products';
import { SITE_URL, VALID_CATEGORIES } from './data/seo';

import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Wishlist from './pages/Wishlist';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';

const staticPages = {
  HomePage: Home,
  ShopPage: Shop,
  ProductDetailPage: ProductDetail,
  CartPage: Cart,
  CheckoutPage: Checkout,
  WishlistPage: Wishlist,
  AboutPage: About,
  ContactPage: Contact,
  PrivacyPage: Privacy,
  NotFoundPage: NotFound,
};

export function getPrerenderRoutes() {
  const staticRoutes = [
    '/',
    '/shop',
    ...VALID_CATEGORIES.map((cat) => `/${cat}`),
    '/about',
    '/contact',
    '/privacy',
  ];
  const productRoutes = products.map((p) => `/product/${p.slug}`);
  return [...staticRoutes, ...productRoutes];
}

export { SITE_URL };

export function render(url) {
  const helmetContext = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <ToastProvider>
          <WishlistProvider>
            <CartProvider>
              <App pages={staticPages} />
            </CartProvider>
          </WishlistProvider>
        </ToastProvider>
      </StaticRouter>
    </HelmetProvider>
  );

  const { helmet } = helmetContext;
  const head = [
    helmet?.title?.toString() || '',
    helmet?.priority?.toString() || '',
    helmet?.meta?.toString() || '',
    helmet?.link?.toString() || '',
    helmet?.script?.toString() || '',
  ]
    .filter(Boolean)
    .join('\n    ');

  return { html, head };
}
