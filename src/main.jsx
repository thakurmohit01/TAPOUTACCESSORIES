import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import './index.css';

const rootEl = document.getElementById('root');
const appTree = (
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <ToastProvider>
          <WishlistProvider>
            <CartProvider>
              <App />
            </CartProvider>
          </WishlistProvider>
        </ToastProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);

const hasPrerenderedContent =
  rootEl.hasChildNodes() &&
  !rootEl.innerHTML.trim().startsWith('<!--app-html-->');

if (hasPrerenderedContent) {
  ReactDOM.hydrateRoot(rootEl, appTree);
} else {
  ReactDOM.createRoot(rootEl).render(appTree);
}
