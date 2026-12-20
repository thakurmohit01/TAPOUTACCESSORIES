import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, ArrowRight } from 'lucide-react';
import Logo from '../ui/Logo';
import Drawer from '../ui/Drawer';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const navLinks = [
  { label: 'Home', to: '/', match: (loc) => loc.pathname === '/' },
  {
    label: 'Chains',
    to: '/shop?category=chains',
    match: (loc) => loc.pathname === '/shop' && loc.search.includes('category=chains'),
  },
  {
    label: 'Lockets',
    to: '/shop?category=lockets',
    match: (loc) => loc.pathname === '/shop' && loc.search.includes('category=lockets'),
  },
  {
    label: 'Rings',
    to: '/shop?category=rings',
    match: (loc) => loc.pathname === '/shop' && loc.search.includes('category=rings'),
  },
  { label: 'About', to: '/about', match: (loc) => loc.pathname === '/about' },
  { label: 'Contact', to: '/contact', match: (loc) => loc.pathname === '/contact' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { totalItems, openCart, openSearch } = useCart();
  const { wishlistCount } = useWishlist();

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
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
            {navLinks.map((item) => {
              const active = item.match(location);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`relative py-2 text-xs uppercase tracking-widest transition-colors duration-200 ${
                    active ? 'text-bone font-semibold' : 'text-steel hover:text-bone'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-chrome" />
                  )}
                </Link>
              );
            })}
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
              Chain • Locket • Ring • More
            </p>
          </div>
        }
      >
        <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-steel/15">
          {navLinks.map((item) => {
            const active = item.match(location);
            return (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between py-4 text-xs uppercase tracking-widest transition-colors ${
                  active ? 'text-bone font-semibold' : 'text-steel hover:text-bone'
                }`}
              >
                <span>{item.label}</span>
                <ArrowRight size={14} className="text-steel/60" />
              </Link>
            );
          })}
          <Link
            to="/shop"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between py-4 text-xs font-semibold uppercase tracking-widest text-bone"
          >
            <span>Shop All Hardware</span>
            <ArrowRight size={14} />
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
