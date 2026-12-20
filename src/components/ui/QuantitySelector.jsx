import { Minus, Plus } from 'lucide-react';

export default function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 10,
  size = 'md',
  disabled = false,
}) {
  const isSmall = size === 'sm';

  return (
    <div
      className={`inline-flex items-center border border-steel/35 bg-charcoal ${
        disabled ? 'opacity-50 pointer-events-none' : ''
      }`}
      role="group"
      aria-label="Quantity selector"
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, quantity - 1))}
        disabled={disabled || quantity <= min}
        aria-label="Decrease quantity"
        className={`flex items-center justify-center text-steel transition-colors hover:bg-white/5 hover:text-bone disabled:opacity-35 ${
          isSmall ? 'h-8 w-8' : 'h-11 w-11'
        }`}
      >
        <Minus size={isSmall ? 13 : 15} />
      </button>
      <span
        className={`flex items-center justify-center border-x border-steel/20 font-medium text-bone select-none ${
          isSmall ? 'h-8 w-9 text-xs' : 'h-11 w-12 text-sm'
        }`}
        aria-live="polite"
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, quantity + 1))}
        disabled={disabled || quantity >= max}
        aria-label="Increase quantity"
        className={`flex items-center justify-center text-steel transition-colors hover:bg-white/5 hover:text-bone disabled:opacity-35 ${
          isSmall ? 'h-8 w-8' : 'h-11 w-11'
        }`}
      >
        <Plus size={isSmall ? 13 : 15} />
      </button>
    </div>
  );
}
