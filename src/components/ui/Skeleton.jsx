/**
 * Shimmer skeleton placeholders for product cards and grids.
 */
export function ProductCardSkeleton() {
  return (
    <div
      className="flex flex-col border border-steel/15 bg-charcoal animate-pulse"
      aria-hidden="true"
    >
      <div className="aspect-square w-full bg-charcoal-light" />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="h-3 w-20 bg-charcoal-light" />
        <div className="h-4 w-3/4 bg-charcoal-light" />
        <div className="h-4 w-1/2 bg-charcoal-light" />
        <div className="mt-auto h-10 w-full bg-charcoal-light" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 4, columns = 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' }) {
  return (
    <div className={`grid gap-4 sm:gap-6 ${columns}`} aria-busy="true" aria-label="Loading products">
      {Array.from({ length: count }).map((_, idx) => (
        <ProductCardSkeleton key={idx} />
      ))}
    </div>
  );
}
