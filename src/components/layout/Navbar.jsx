import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, ArrowRight, ChevronDown } from 'lucide-react';
import Logo from '../ui/Logo';
import Drawer from '../ui/Drawer';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const productCategories = [
  {
    label: 'All Products',
    to: '/shop',
    match: (loc) => loc.pathname === '/shop' && !loc.search.includes('category='),
  },
  {
    label: 'Rings',
    to: '/shop?category=rings',
    match: (loc) => loc.pathname === '/shop' && loc.search.includes('category=rings'),
  },
  {
    label: 'Bracelets',
    to: '/shop?category=bracelets',
    badge: 'New',
    match: (loc) => loc.pathname === '/shop' && loc.search.includes('category=bracelets'),
  },
  {
    label: 'Keychains',
    to: '/shop?category=keychains',
    badge: 'New',
    match: (loc) => loc.pathname === '/shop' && loc.search.includes('category=keychains'),
  },
  {
    label: 'Chains',
    to: '/shop?category=chains',
    match: (loc) => loc.pathname === '/shop' && loc.search.includes('category=chains'),
  },
  {
    label: 'Pendants & Lockets',
    to: '/shop?category=lockets',
    match: (loc) => loc.pathname === '/shop' && loc.search.includes('category=lockets'),
  },
  {
    label: 'Tattoos',
    to: '/shop?category=tattoos',
    soon: true,
    match: (loc) => loc.pathname === '/shop' && loc.search.includes('category=tattoos'),
  },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(true);
  const location = useLocation();
  const { totalItems, openCart, openSearch } = useCart();
  const { wishlistCount } = useWishlist();

  const isHomeActive = location.pathname === '/';
  const isProductsActive =
    location.pathname === '/shop' || location.pathname.startsWith('/product/');
  const isAboutActive = location.pathname === '/about';
  const isContactActive = location.pathname === '/contact';

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-steel/20 bg-ink/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Mobile Menu Button + Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center border border-steel/25 text-bone transition-colors hover:border-bone lg:hidden"
            >
              <Menu size={20} />
            </button>
            <Logo />
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
            <Link
              to="/"
              className={`relative py-2 text-xs uppercase tracking-widest transition-colors duration-200 ${
                isHomeActive ? 'text-bone font-semibold' : 'text-steel hover:text-bone'
              }`}
            >
              Home
              {isHomeActive && (
                <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-chrome" />
              )}
            </Link>

            {/* PRODUCTS Hover Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <Link
                to="/shop"
                onClick={() => setProductsOpen(false)}
                aria-haspopup="true"
                aria-expanded={productsOpen}
                className={`relative inline-flex items-center gap-1.5 py-2 text-xs uppercase tracking-widest transition-colors duration-200 ${
                  isProductsActive || productsOpen
                    ? 'text-bone font-semibold'
                    : 'text-steel hover:text-bone'
                }`}
              >
                <span>Products</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    productsOpen ? 'rotate-180 text-bone' : 'text-steel/80'
                  }`}
                />
                {isProductsActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-chrome" />
                )}
              </Link>

              {/* Hover Bridge + Dropdown Panel */}
              <div
                className={`absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3 transition-all duration-200 ${
                  productsOpen
                    ? 'pointer-events-auto translate-y-0 opacity-100'
                    : 'pointer-events-none -translate-y-1.5 opacity-0'
                }`}
              >
                <div className="border border-steel/30 bg-charcoal p-2 shadow-2xl shadow-black/80">
                  <div className="flex flex-col divide-y divide-steel/10">
                    {productCategories.map((cat) => {
                      const active = cat.match(location);
                      return (
                        <Link
                          key={cat.label}
                          to={cat.to}
                          onClick={() => setProductsOpen(false)}
                          className={`group flex items-center justify-between px-3.5 py-2.5 text-xs uppercase tracking-widest transition-colors ${
                            active
                              ? 'bg-ink text-bone font-semibold'
                              : 'text-steel hover:bg-ink hover:text-bone'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            <span>{cat.label}</span>
                            {cat.badge && (
                              <span className="border border-accent/80 bg-accent px-1.5 py-0.5 text-[8px] font-semibold leading-none tracking-wider text-bone">
                                {cat.badge}
                              </span>
                            )}
                            {cat.soon && (
                              <span className="border border-red-400/50 bg-[#9B0000] px-1.5 py-0.5 text-[8px] font-bold leading-none tracking-wider text-bone">
                                COMING SOON
                              </span>
                            )}
                          </span>
                          <ArrowRight
                            size={12}
                            className="text-steel/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-bone"
                          />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <Link
              to="/about"
              className={`relative py-2 text-xs uppercase tracking-widest transition-colors duration-200 ${
                isAboutActive ? 'text-bone font-semibold' : 'text-steel hover:text-bone'
              }`}
            >
              About
              {isAboutActive && (
                <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-chrome" />
              )}
            </Link>

            <Link
              to="/contact"
              className={`relative py-2 text-xs uppercase tracking-widest transition-colors duration-200 ${
                isContactActive ? 'text-bone font-semibold' : 'text-steel hover:text-bone'
              }`}
            >
              Contact
              {isContactActive && (
                <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-chrome" />
              )}
            </Link>
          </nav>

          {/* Right: Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search products"
              className="flex h-10 w-10 items-center justify-center text-steel transition-colors hover:bg-white/5 hover:text-bone"
            >
              <Search size={19} />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistCount} items)`}
              className="relative flex h-10 w-10 items-center justify-center text-steel transition-colors hover:bg-white/5 hover:text-bone"
            >
              <Heart size={19} />
              {wishlistCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold leading-none text-bone">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag (${totalItems} items)`}
              className="relative flex h-10 w-10 items-center justify-center text-steel transition-colors hover:bg-white/5 hover:text-bone"
            >
              <ShoppingBag size={19} />
              {totalItems > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-chrome px-1 text-[10px] font-bold leading-none text-ink">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      <Drawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        title="Menu"
        side="left"
        footer={
          <div className="space-y-2 text-xs text-steel/80">
            <p className="font-script text-2xl text-bone">Elevate Your Style</p>
            <p className="uppercase tracking-widest text-[10px] text-steel">
              Rings • Bracelets • Keychains • Chains • Tattoos
            </p>
          </div>
        }
      >
        <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-steel/15">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center justify-between py-4 text-xs uppercase tracking-widest transition-colors ${
              isHomeActive ? 'text-bone font-semibold' : 'text-steel hover:text-bone'
            }`}
          >
            <span>Home</span>
            <ArrowRight size={14} className="text-steel/60" />
          </Link>

          {/* Mobile Collapsible Products Menu */}
          <div className="py-2">
            <button
              type="button"
              onClick={() => setMobileProductsOpen((prev) => !prev)}
              aria-expanded={mobileProductsOpen}
              className={`flex w-full items-center justify-between py-2.5 text-xs uppercase tracking-widest transition-colors ${
                isProductsActive ? 'text-bone font-semibold' : 'text-steel hover:text-bone'
              }`}
            >
              <span>Products</span>
              <ChevronDown
                size={15}
                className={`transition-transform duration-200 ${
                  mobileProductsOpen ? 'rotate-180 text-bone' : 'text-steel/60'
                }`}
              />
            </button>

            {mobileProductsOpen && (
              <div className="mt-1 flex flex-col border-l border-steel/25 pl-4">
                {productCategories.map((cat) => {
                  const active = cat.match(location);
                  return (
                    <Link
                      key={cat.label}
                      to={cat.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between py-2.5 text-xs uppercase tracking-widest transition-colors ${
                        active ? 'text-bone font-semibold' : 'text-steel/85 hover:text-bone'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        {cat.label}
                        {cat.badge && (
                          <span className="border border-accent/80 bg-accent px-1.5 py-0.5 text-[8px] font-semibold leading-none text-bone">
                            {cat.badge}
                          </span>
                        )}
                        {cat.soon && (
                          <span className="border border-red-400/50 bg-[#9B0000] px-1.5 py-0.5 text-[8px] font-bold leading-none text-bone">
                            COMING SOON
                          </span>
                        )}
                      </span>
                      <ArrowRight size={12} className="text-steel/50" />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            to="/about"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center justify-between py-4 text-xs uppercase tracking-widest transition-colors ${
              isAboutActive ? 'text-bone font-semibold' : 'text-steel hover:text-bone'
            }`}
          >
            <span>About</span>
            <ArrowRight size={14} className="text-steel/60" />
          </Link>

          <Link
            to="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center justify-between py-4 text-xs uppercase tracking-widest transition-colors ${
              isContactActive ? 'text-bone font-semibold' : 'text-steel hover:text-bone'
            }`}
          >
            <span>Contact</span>
            <ArrowRight size={14} className="text-steel/60" />
          </Link>

          <Link
            to="/wishlist"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between py-4 text-xs uppercase tracking-widest text-steel hover:text-bone"
          >
            <span>Wishlist ({wishlistCount})</span>
            <ArrowRight size={14} className="text-steel/60" />
          </Link>
        </nav>
      </Drawer>
    </>
  );
}
