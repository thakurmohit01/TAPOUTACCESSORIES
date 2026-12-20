import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import FilterSidebar from '../components/product/FilterSidebar';
import Drawer from '../components/ui/Drawer';
import Button from '../components/ui/Button';
import SEOHead from '../components/ui/SEOHead';
import { ProductGridSkeleton } from '../components/ui/Skeleton';
import { useSimulatedLoading } from '../hooks/useSimulatedLoading';

const MAX_CATALOG_PRICE = 3000;
const PAGE_SIZE = 8;

const sortOptions = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Newest', value: 'newest' },
  { label: 'Top Rated', value: 'rating' },
];

const validCategories = ['chains', 'lockets', 'rings'];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get('category');
  const urlQuery = searchParams.get('q') || '';

  const initialCategory = validCategories.includes(urlCategory) ? urlCategory : 'all';

  const [filters, setFilters] = useState({
    category: initialCategory,
    maxPrice: MAX_CATALOG_PRICE,
    materials: [],
    colors: [],
    inStockOnly: false,
  });
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync filter state when URL ?category= changes (e.g., clicking Navbar category links)
  useEffect(() => {
    const nextCat = validCategories.includes(urlCategory) ? urlCategory : 'all';
    setFilters((prev) => (prev.category === nextCat ? prev : { ...prev, category: nextCat }));
    setVisibleCount(PAGE_SIZE);
  }, [urlCategory]);

  const isLoading = useSimulatedLoading(
    [filters.category, sortBy, urlQuery, filters.inStockOnly, filters.colors.join(',')],
    260
  );

  const handleFilterChange = (nextFilters) => {
    setFilters(nextFilters);
    setVisibleCount(PAGE_SIZE);

    const nextParams = new URLSearchParams(searchParams);
    if (nextFilters.category && nextFilters.category !== 'all') {
      nextParams.set('category', nextFilters.category);
    } else {
      nextParams.delete('category');
    }
    setSearchParams(nextParams, { replace: true });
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
    setSearchParams({}, { replace: true });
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

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const pageHeading =
    filters.category === 'all'
      ? 'All Hardware'
      : filters.category.charAt(0).toUpperCase() + filters.category.slice(1);

  const activeFilterCount =
    (filters.category !== 'all' ? 1 : 0) +
    (filters.maxPrice < MAX_CATALOG_PRICE ? 1 : 0) +
    filters.colors.length +
    filters.materials.length +
    (filters.inStockOnly ? 1 : 0);

  return (
    <>
      <SEOHead
        title={`Shop ${pageHeading}`}
        description={`Browse TAP OUT ACCESSORIES ${pageHeading.toLowerCase()} engineered from 316L surgical-grade stainless steel.`}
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
          <div>
            <h1 className="font-heading text-4xl uppercase tracking-wider text-bone sm:text-5xl">
              {pageHeading}
            </h1>
            <p className="mt-1.5 text-xs uppercase tracking-widest text-steel/80">
              Showing {displayedProducts.length} of {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'piece' : 'pieces'}
              {urlQuery && (
                <span>
                  {' '}
                  for &ldquo;<strong className="text-bone">{urlQuery}</strong>&rdquo;
                </span>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Mobile Filter Trigger */}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex items-center gap-2 border border-steel/35 bg-charcoal px-4 py-2.5 text-xs font-semibold uppercase tracking-widest text-bone transition-colors hover:border-bone lg:hidden"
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
                className="rounded-none border border-steel/35 bg-charcoal px-3.5 py-2.5 text-xs uppercase tracking-wider text-bone focus:border-accent focus:outline-none"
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
            {isLoading ? (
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
