import { RotateCcw } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';

const categoryOptions = [
  { label: 'All Hardware', value: 'all' },
  { label: 'Chains', value: 'chains' },
  { label: 'Lockets & Pendants', value: 'lockets' },
  { label: 'Rings', value: 'rings' },
];

const materialOptions = [
  { label: '316L Stainless Steel', keyword: '316L' },
  { label: 'Stainless Steel', keyword: 'Stainless Steel' },
  { label: '18K Gold Plated', keyword: '18K Gold' },
  { label: 'Black PVD Coating', keyword: 'PVD' },
  { label: 'Black Onyx Inlay', keyword: 'Black Onyx' },
];

const colorOptions = [
  { label: 'Silver', hex: '#C0C0C0' },
  { label: 'Gold', hex: '#D4AF37' },
  { label: 'Black', hex: '#1F1F1F' },
];

export default function FilterSidebar({
  filters,
  onChange,
  onReset,
  maxCatalogPrice = 3000,
}) {
  const toggleArrayFilter = (field, value) => {
    const current = filters[field] || [];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onChange({ ...filters, [field]: updated });
  };

  return (
    <div className="space-y-7">
      {/* Header + Reset */}
      <div className="flex items-center justify-between border-b border-steel/20 pb-3">
        <h2 className="font-heading text-lg uppercase tracking-wider text-bone">
          Filters
        </h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-steel hover:text-bone transition-colors"
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {/* Category */}
      <div className="space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-bone">
          Category
        </h3>
        <div className="space-y-2">
          {categoryOptions.map((cat) => {
            const active = filters.category === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => onChange({ ...filters, category: cat.value })}
                className={`flex w-full items-center justify-between border px-3 py-2 text-left text-xs uppercase tracking-wider transition-all ${
                  active
                    ? 'border-bone bg-charcoal-light text-bone font-semibold'
                    : 'border-steel/15 bg-ink text-steel hover:border-steel/45 hover:text-bone'
                }`}
              >
                <span>{cat.label}</span>
                {active && <span className="h-1.5 w-1.5 bg-bone" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="space-y-3 border-t border-steel/15 pt-6">
        <div className="flex items-center justify-between">
          <label
            htmlFor="price-range-slider"
            className="text-xs font-semibold uppercase tracking-widest text-bone"
          >
            Max Price
          </label>
          <span className="text-xs font-semibold text-bone">
            {formatCurrency(filters.maxPrice)}
          </span>
        </div>
        <input
          id="price-range-slider"
          type="range"
          min={900}
          max={maxCatalogPrice}
          step={100}
          value={filters.maxPrice}
          onChange={(e) =>
            onChange({ ...filters, maxPrice: Number(e.target.value) })
          }
          className="h-1.5 w-full cursor-pointer appearance-none bg-charcoal-light accent-bone"
        />
        <div className="flex justify-between text-[11px] text-steel/65">
          <span>₹900</span>
          <span>{formatCurrency(maxCatalogPrice)}</span>
        </div>
      </div>

      {/* Color */}
      <div className="space-y-3 border-t border-steel/15 pt-6">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-bone">
          Finish / Color
        </h3>
        <div className="flex flex-wrap gap-2">
          {colorOptions.map((color) => {
            const selected = filters.colors.includes(color.label);
            return (
              <button
                key={color.label}
                type="button"
                onClick={() => toggleArrayFilter('colors', color.label)}
                aria-pressed={selected}
                className={`inline-flex items-center gap-2 border px-3 py-2 text-xs uppercase tracking-wider transition-all ${
                  selected
                    ? 'border-bone bg-charcoal-light text-bone font-semibold'
                    : 'border-steel/25 bg-ink text-steel hover:border-steel/60'
                }`}
              >
                <span
                  className="h-3 w-3 border border-steel/50"
                  style={{ backgroundColor: color.hex }}
                />
                {color.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Material */}
      <div className="space-y-3 border-t border-steel/15 pt-6">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-bone">
          Material
        </h3>
        <div className="space-y-2.5">
          {materialOptions.map((mat) => {
            const checked = filters.materials.includes(mat.keyword);
            return (
              <label
                key={mat.keyword}
                className="flex cursor-pointer items-center gap-3 text-xs text-steel hover:text-bone"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleArrayFilter('materials', mat.keyword)}
                  className="h-4 w-4 rounded-none border-steel/40 bg-ink accent-bone"
                />
                <span>{mat.label}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* In Stock Toggle */}
      <div className="border-t border-steel/15 pt-6">
        <label className="flex cursor-pointer items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-widest text-bone">
            In Stock Only
          </span>
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) =>
              onChange({ ...filters, inStockOnly: e.target.checked })
            }
            className="h-4 w-4 rounded-none border-steel/40 bg-ink accent-bone"
          />
        </label>
      </div>
    </div>
  );
}
