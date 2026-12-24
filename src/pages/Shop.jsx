import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Bell, CheckCircle2, ChevronRight, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { products } from '../data/products';
import { CATEGORY_SEO, VALID_CATEGORIES, getBreadcrumbJsonLd } from '../data/seo';
import ProductCard from '../components/product/ProductCard';
import FilterSidebar from '../components/product/FilterSidebar';
import Badge from '../components/ui/Badge';
import Drawer from '../components/ui/Drawer';
import Button from '../components/ui/Button';
import SEOHead from '../components/ui/SEOHead';
import { ProductGridSkeleton } from '../components/ui/Skeleton';
import { useSimulatedLoading } from '../hooks/useSimulatedLoading';

const MAX_CATALOG_PRICE = 3000;
const PAGE_SIZE = 12;

const sortOptions = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Newest', value: 'newest' },
  { label: 'Top Rated', value: 'rating' },
];

export default function Shop({ forcedCategory = null }) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get('category');
  const urlQuery = searchParams.get('q') || '';

  const resolvedCategory =
    forcedCategory && VALID_CATEGORIES.includes(forcedCategory)
      ? forcedCategory
      : VALID_CATEGORIES.includes(urlCategory)
        ? urlCategory
        : 'all';

  const [filters, setFilters] = useState({
    category: resolvedCategory,
    maxPrice: MAX_CATALOG_PRICE,
    materials: [],
    colors: [],
    inStockOnly: false,
  });
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [tattooEmail, setTattooEmail] = useState('');
  const [tattooNotifyState, setTattooNotifyState] = useState({ submitted: false, error: '' });

  // Redirect legacy /shop?category=<cat> URLs to clean /<cat> routes
  useEffect(() => {
    if (!forcedCategory && urlCategory && VALID_CATEGORIES.includes(urlCategory)) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('category');
      const qs = nextParams.toString();
      navigate(`/${urlCategory}${qs ? `?${qs}` : ''}`, { replace: true });
    }
  }, [forcedCategory, urlCategory, searchParams, navigate]);

  // Sync filter state when route category changes
  useEffect(() => {
    setFilters((prev) =>
      prev.category === resolvedCategory ? prev : { ...prev, category: resolvedCategory }
    );
    setVisibleCount(PAGE_SIZE);
  }, [resolvedCategory]);

  const isLoading = useSimulatedLoading(
    [filters.category, sortBy, urlQuery, filters.inStockOnly, filters.materials.join(',')],
    220
  );

  const handleFilterChange = (nextFilters) => {
    setFilters(nextFilters);
    setVisibleCount(PAGE_SIZE);

    if (nextFilters.category !== filters.category) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('category');
      const qs = nextParams.toString();
      const targetPath =
        nextFilters.category && nextFilters.category !== 'all'
          ? `/${nextFilters.category}`
          : '/shop';
      navigate(`${targetPath}${qs ? `?${qs}` : ''}`, { replace: true });
    }
  };

  const resetFilters = () => {
    setFilters({
      category: 'all',
      maxPrice: MAX_CATALOG_PRICE,
      materials: [],
      colors: [],
      inStockOnly: false,
    });
    setSortBy('featured');
    setVisibleCount(PAGE_SIZE);
    navigate('/shop', { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = urlQuery.trim().toLowerCase();

    const list = products.filter((item) => {
      if (filters.category !== 'all' && item.category !== filters.category) {
        return false;
      }
      if (item.price > filters.maxPrice) {
        return false;
      }
      if (filters.inStockOnly && !item.inStock) {
        return false;
      }
      if (
        filters.colors.length > 0 &&
        !filters.colors.includes(item.color)
      ) {
        return false;
      }
      if (
        filters.materials.length > 0 &&
        !filters.materials.some((kw) =>
          item.material.toLowerCase().includes(kw.toLowerCase())
        )
      ) {
        return false;
      }
      if (q) {
        const matchesSearch =
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.material.toLowerCase().includes(q) ||
          item.color.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      default:
        // Featured puts Best Sellers first
        sorted.sort(
          (a, b) =>
            Number(b.badge === 'Best Seller') - Number(a.badge === 'Best Seller')
        );
        break;
    }

    return sorted;
  }, [filters, sortBy, urlQuery]);

  const handleTattooNotify = (e) => {
    e.preventDefault();
    if (!tattooEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(tattooEmail)) {
      setTattooNotifyState({
        submitted: false,
        error: 'Enter a valid email address for drop alerts.',
      });
      return;
    }
    setTattooNotifyState({ submitted: true, error: '' });
    setTattooEmail('');
  };

  const isTattoosCategory = filters.category === 'tattoos';

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const seoMeta = CATEGORY_SEO[filters.category] || CATEGORY_SEO.all;
  const pageHeading = seoMeta.heading;

  const breadcrumbSchema = getBreadcrumbJsonLd(
    filters.category === 'all'
      ? [
          { name: 'Home', path: '/' },
          { name: 'Shop', path: '/shop' },
        ]
      : [
          { name: 'Home', path: '/' },
          { name: 'Shop', path: '/shop' },
          { name: pageHeading, path: seoMeta.path },
        ]
  );

  const activeFilterCount =
    (filters.category !== 'all' ? 1 : 0) +
    (filters.maxPrice < MAX_CATALOG_PRICE ? 1 : 0) +
    filters.materials.length +
    (filters.inStockOnly ? 1 : 0);

  return (
    <>
      <SEOHead
        fullTitle={seoMeta.title}
        description={seoMeta.description}
        canonicalPath={seoMeta.path}
        jsonLd={breadcrumbSchema}
      />

      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs uppercase tracking-widest text-steel/75">
          <Link to="/" className="hover:text-bone transition-colors">
            Home
          </Link>
          <ChevronRight size={13} />
          <Link to="/shop" className={filters.category === 'all' ? 'text-bone font-medium' : 'hover:text-bone'}>
            Shop
          </Link>
          {filters.category !== 'all' && (
            <>
              <ChevronRight size={13} />
              <span className="text-bone font-medium">{pageHeading}</span>
            </>
          )}
        </nav>

        {/* Top Title + Result Count + Controls */}
        <div className="mb-8 flex flex-col gap-4 border-b border-steel/20 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h1 className="font-heading text-4xl uppercase tracking-wider text-bone sm:text-5xl">
              {pageHeading}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-steel/90">
              {seoMeta.intro}
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-steel/80">
              {isTattoosCategory ? (
                <span className="font-semibold text-red-400">
                  Coming Soon &bull; Temporary &amp; Semi-Permanent Ink Drops
                </span>
              ) : (
                <>
                  Showing {displayedProducts.length} of {filteredProducts.length}{' '}
                  {filteredProducts.length === 1 ? 'piece' : 'pieces'}
                  {urlQuery && (
                    <span>
                      {' '}
                      for &ldquo;<strong className="text-bone">{urlQuery}</strong>&rdquo;
                    </span>
                  )}
                </>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Mobile Filter Trigger */}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 border border-steel/35 bg-charcoal px-4 py-2.5 text-xs font-semibold uppercase tracking-widest text-bone transition-colors hover:border-bone lg:hidden"
            >
              <SlidersHorizontal size={14} />
              Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <label
                htmlFor="shop-sort"
                className="text-[11px] uppercase tracking-widest text-steel/75"
              >
                Sort:
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="min-h-[44px] rounded-none border border-steel/35 bg-charcoal px-3.5 py-2.5 text-xs uppercase tracking-wider text-bone focus:border-accent focus:outline-none"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-charcoal text-bone">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Active Search Query Chip */}
        {urlQuery && (
          <div className="mb-6 flex items-center gap-2">
            <span className="inline-flex items-center gap-2 border border-steel/35 bg-charcoal px-3 py-1.5 text-xs text-bone">
              Search: &ldquo;{urlQuery}&rdquo;
              <button
                type="button"
                aria-label="Clear search query"
                onClick={() => {
                  const next = new URLSearchParams(searchParams);
                  next.delete('q');
                  setSearchParams(next);
                }}
                className="text-steel hover:text-bone"
              >
                <X size={13} />
              </button>
            </span>
          </div>
        )}

        {/* Main Two-Column Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 xl:col-span-2">
            <div className="sticky top-28 border border-steel/20 bg-charcoal p-5">
              <FilterSidebar
                filters={filters}
                onChange={handleFilterChange}
                onReset={resetFilters}
                maxCatalogPrice={MAX_CATALOG_PRICE}
              />
            </div>
          </aside>

          {/* Product Grid: 2 cols mobile, 3 cols tablet, 4 cols desktop */}
          <div className="lg:col-span-9 xl:col-span-10">
            {isTattoosCategory ? (
              <div className="relative overflow-hidden border border-[#9B0000]/60 bg-charcoal">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="relative min-h-[320px] lg:col-span-5">
                    <img
                      src="/images/categories/tattoos.webp"
                      alt="Dark gothic tribal and cyber-sigilism temporary tattoo preview for the upcoming Tap Out Accessories Tattoos Collection"
                      width="720"
                      height="960"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-charcoal" />
                    <div className="absolute left-5 top-5">
                      <Badge variant="Coming Soon">Coming Soon</Badge>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
                    <div className="inline-flex w-fit items-center gap-2 border border-[#9B0000]/70 bg-[#9B0000]/20 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-red-300">
                      <Sparkles size={13} /> New Category Dropping Soon
                    </div>

                    <h2 className="mt-5 font-heading text-4xl uppercase tracking-wider text-bone sm:text-5xl">
                      Tattoos Collection
                    </h2>

                    <p className="mt-2 font-script text-3xl text-steel">
                      Art That Becomes Part Of Your Style
                    </p>

                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-steel/85">
                      Our debut lineup of waterproof dark tribal, cyber-sigilism, and gothic
                      temporary &amp; semi-permanent tattoos is currently in final production.
                      Zero commitment, ultra-sharp ink density, engineered to last up to 14 days.
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-3 text-xs uppercase tracking-widest text-steel sm:grid-cols-3">
                      <div className="border border-steel/20 bg-ink p-3">
                        <span className="block text-bone font-semibold">Waterproof</span>
                        <span className="mt-0.5 block text-[10px] text-steel/70">Sweat &amp; Shower Proof</span>
                      </div>
                      <div className="border border-steel/20 bg-ink p-3">
                        <span className="block text-bone font-semibold">Skin-Safe Ink</span>
                        <span className="mt-0.5 block text-[10px] text-steel/70">Plant-Based Formula</span>
                      </div>
                      <div className="border border-steel/20 bg-ink p-3">
                        <span className="block text-bone font-semibold">Dark Y2K Art</span>
                        <span className="mt-0.5 block text-[10px] text-steel/70">Original Gothic Drops</span>
                      </div>
                    </div>

                    {tattooNotifyState.submitted ? (
                      <div className="mt-7 flex items-center gap-3 border border-steel/45 bg-ink px-5 py-4 text-sm text-bone shadow-silver-glow">
                        <CheckCircle2 size={18} className="shrink-0 text-bone" />
                        <span>
                          You&apos;re on the VIP list. We&apos;ll notify you the moment the Tattoos
                          Collection drops.
                        </span>
                      </div>
                    ) : (
                      <form onSubmit={handleTattooNotify} noValidate className="mt-7 max-w-lg">
                        <label
                          htmlFor="tattoo-notify-email"
                          className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-bone"
                        >
                          Get Notified When Tattoos Launch
                        </label>
                        <div className="flex flex-col gap-3 sm:flex-row sm:gap-0">
                          <input
                            id="tattoo-notify-email"
                            type="email"
                            value={tattooEmail}
                            onChange={(e) => {
                              setTattooEmail(e.target.value);
                              if (tattooNotifyState.error) {
                                setTattooNotifyState({ submitted: false, error: '' });
                              }
                            }}
                            placeholder="ENTER YOUR EMAIL FOR DROP ALERT"
                            className="flex-1 rounded-none border border-steel/40 bg-ink px-4 py-3 text-xs tracking-wider text-bone placeholder:text-steel/45 focus:border-bone focus:outline-none"
                          />
                          <Button type="submit" variant="chrome" size="md" className="sm:border-l-0">
                            <Bell size={14} /> Notify Me
                          </Button>
                        </div>
                        {tattooNotifyState.error && (
                          <p className="mt-2 text-xs text-red-400">{tattooNotifyState.error}</p>
                        )}
                      </form>
                    )}

                    <div className="mt-7 border-t border-steel/15 pt-6">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={resetFilters}
                      >
                        Browse Available Hardware &rarr;
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ) : isLoading ? (
              <ProductGridSkeleton
                count={8}
                columns="grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
              />
            ) : filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center border border-steel/20 bg-charcoal px-6 py-20 text-center">
                <h2 className="font-heading text-3xl uppercase tracking-wider text-bone">
                  No Hardware Matches Your Filters
                </h2>
                <p className="mt-2 max-w-md text-sm text-steel/80">
                  Try widening your price limit, unchecking stock filters, or resetting your active
                  material selections.
                </p>
                <Button
                  type="button"
                  variant="chrome"
                  onClick={resetFilters}
                  className="mt-6"
                >
                  Reset All Filters
                </Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
                  {displayedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Load More Pagination */}
                {hasMore && (
                  <div className="mt-12 flex flex-col items-center gap-3 border-t border-steel/15 pt-8">
                    <p className="text-xs uppercase tracking-widest text-steel/75">
                      Showing {displayedProducts.length} of {filteredProducts.length} Products
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    >
                      Load More Hardware
                    </Button>
                  </div>
                )}
              </>
            )}

            {/* Category Guide Copy */}
            {seoMeta.guideParagraphs?.length > 0 && (
              <section className="mt-14 border-t border-steel/20 pt-10">
                <div className="border border-steel/15 bg-charcoal/60 p-6 sm:p-8 space-y-3">
                  <h2 className="font-heading text-2xl uppercase tracking-wider text-bone">
                    {seoMeta.guideHeading}
                  </h2>
                  {seoMeta.guideParagraphs.map((paragraph, idx) => (
                    <p key={idx} className="text-sm leading-relaxed text-steel/90">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Collapsible Filter Drawer */}
      <Drawer
        isOpen={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        title="Filter Hardware"
        side="left"
        footer={
          <Button
            type="button"
            variant="chrome"
            onClick={() => setMobileFiltersOpen(false)}
            className="w-full"
          >
            Show {filteredProducts.length} Results
          </Button>
        }
      >
        <FilterSidebar
          filters={filters}
          onChange={handleFilterChange}
          onReset={resetFilters}
          maxCatalogPrice={MAX_CATALOG_PRICE}
        />
      </Drawer>
    </>
  );
}
