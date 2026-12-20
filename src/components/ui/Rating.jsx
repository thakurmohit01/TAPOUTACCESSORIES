import { Star } from 'lucide-react';

export default function Rating({ value = 0, count, showValue = false, size = 14 }) {
  const rounded = Math.round(value);

  return (
    <div className="inline-flex items-center gap-1.5" aria-label={`Rated ${value} out of 5 stars`}>
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            className={
              star <= rounded
                ? 'fill-steel text-steel'
                : 'fill-transparent text-steel/30'
            }
          />
        ))}
      </div>
      {showValue && <span className="text-xs font-medium text-bone">{value.toFixed(1)}</span>}
      {typeof count === 'number' && (
        <span className="text-xs text-steel/75">({count})</span>
      )}
    </div>
  );
}
