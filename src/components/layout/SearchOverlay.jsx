import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { products } from '../../data/products';
import { formatCurrency } from '../../utils/formatCurrency';
import { useCart } from '../../context/CartContext';
import Badge from '../ui/Badge';

const quickCategories = [
  { label: 'All', value: 'all' },
  { label: 'Rings', value: 'rings' },
  { label: 'Bracelets', value: 'bracelets' },
  { label: 'Keychains', value: 'keychains' },
  { label: 'Chains', value: 'chains' },
  { label: 'Lockets', value: 'lockets' },
  { label: 'Tattoos (Soon)', value: 'tattoos' },
];

export default function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useCart();
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState('all');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isSearchOpen) return;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 60);
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeSearch();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = activeCat === 'all' || product.category === activeCat;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.material.toLowerCase().includes(q) ||
        product.color.toLowerCase().includes(q)
      );
    });
  }, [query, activeCat]);

  const handleViewAll = (e) => {
    e.preventDefault();
    const basePath = activeCat !== 'all' ? `/${activeCat}` : '/shop';
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    closeSearch();
    navigate(`${basePath}${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Search catalog"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeSearch}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="relative z-10 mx-auto mt-0 w-full max-w-4xl border-b border-x border-steel/30 bg-charcoal shadow-2xl max-h-[88vh] flex flex-col"
          >
            {/* Search Input Header */}
            <form onSubmit={handleViewAll} className="border-b border-steel/20 p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <Search size={20} className="text-steel shrink-0" />
                <label htmlFor="global-search-input" className="sr-only">
                  Search products by name or category
                </label>
                <input
                  id="global-search-input"
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Crown ring, bracelets, star keychains, chains..."
                  className="w-full bg-transparent text-base sm:text-lg text-bone placeholder:text-steel/45 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-xs uppercase tracking-widest text-steel hover:text-bone"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="flex h-11 w-11 shrink-0 items-center justify-center border border-steel/25 text-steel transition-colors hover:border-bone hover:text-bone"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Category Filter Pills (Sharp edges, 44px tap targets) */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {quickCategories.map((cat) => (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => setActiveCat(cat.value)}
                    className={`min-h-[44px] border px-3.5 py-2 text-[11px] uppercase tracking-widest transition-all ${
                      activeCat === cat.value
                        ? 'border-bone bg-bone text-ink font-semibold'
                        : 'border-steel/25 bg-ink text-steel hover:border-steel/60 hover:text-bone'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </form>

            {/* Live Results List */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-widest text-steel/75">
                <span>
                  {results.length} {results.length === 1 ? 'Product' : 'Products'} Found
                </span>
                <button
                  type="button"
                  onClick={handleViewAll}
                  className="inline-flex items-center gap-1 text-bone hover:text-accent transition-colors"
                >
                  Open in Shop <ArrowRight size={13} />
                </button>
              </div>

              {activeCat === 'tattoos' ? (
                <div className="py-12 text-center space-y-3">
                  <Badge variant="Coming Soon">Coming Soon</Badge>
                  <p className="font-heading text-2xl uppercase tracking-wider text-bone">
                    Tattoos Collection — Dropping Soon
                  </p>
                  <p className="mx-auto max-w-md text-sm text-steel/75">
                    Temporary &amp; semi-permanent dark Y2K tattoos are on the way. Visit the
                    Tattoos page to join the early drop alert list.
                  </p>
                  <button
                    type="button"
                    onClick={handleViewAll}
                    className="mt-2 inline-flex items-center gap-2 border border-bone bg-chrome px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-ink transition-all hover:bg-chrome-bright"
                  >
                    View Tattoos Preview <ArrowRight size={14} />
                  </button>
                </div>
              ) : results.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="font-heading text-2xl uppercase tracking-wider text-bone">
                    No matching hardware
                  </p>
                  <p className="mt-1 text-sm text-steel/75">
                    Try searching for &ldquo;Cuban&rdquo;, &ldquo;Signet&rdquo;, &ldquo;Locket&rdquo;, or &ldquo;Gold&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {results.slice(0, 8).map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.slug}`}
                      onClick={closeSearch}
                      className="group flex items-center gap-4 border border-steel/15 bg-ink p-3 transition-all hover:border-steel/50 hover:shadow-silver-glow"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        width="72"
                        height="72"
                        loading="lazy"
                        className="h-[72px] w-[72px] shrink-0 object-cover border border-steel/15"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] uppercase tracking-widest text-steel/70">
                            {product.category}
                          </span>
                          {!product.inStock ? (
                            <Badge variant="Sold Out">Sold Out</Badge>
                          ) : (
                            product.badge && <Badge>{product.badge}</Badge>
                          )}
                        </div>
                        <h4 className="mt-1 truncate text-sm font-medium text-bone group-hover:text-white">
                          {product.name}
                        </h4>
                        <div className="mt-1 flex items-center gap-2">
                          <span className="text-sm font-semibold text-bone">
                            {formatCurrency(product.price)}
                          </span>
                          {product.comparePrice && (
                            <span className="text-xs text-steel/50 line-through">
                              {formatCurrency(product.comparePrice)}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
