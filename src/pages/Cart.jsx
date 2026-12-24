import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShoppingBag, Tag, Trash2, Truck, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatCurrency';
import QuantitySelector from '../components/ui/QuantitySelector';
import Button from '../components/ui/Button';
import SEOHead from '../components/ui/SEOHead';

export default function Cart() {
  const {
    items,
    coupon,
    subtotal,
    discountAmount,
    shippingCost,
    amountToFreeShipping,
    freeShippingThreshold,
    grandTotal,
    updateQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon,
    clearCart,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState(null);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.ok) {
      setCouponInput('');
    }
  };

  const progressPercent = Math.min(
    100,
    Math.round(((subtotal - discountAmount) / freeShippingThreshold) * 100)
  );

  return (
    <>
      <SEOHead
        fullTitle="Shopping Bag | Tap Out Accessories"
        description="Review your selected 316L stainless steel chains, rings, bracelets, and lockets in your Tap Out Accessories shopping bag."
        canonicalPath="/cart"
        noindex
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-steel/20 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-steel">Your Selection</p>
            <h1 className="mt-1 font-heading text-4xl uppercase tracking-wider text-bone sm:text-5xl">
              Shopping Bag
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="self-start text-xs uppercase tracking-widest text-steel/70 hover:text-red-400 transition-colors sm:self-auto"
            >
              Clear Entire Bag
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center border border-steel/20 bg-charcoal px-6 py-20 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center border border-steel/30 bg-ink text-steel">
              <ShoppingBag size={28} />
            </div>
            <h2 className="font-heading text-3xl uppercase tracking-wider text-bone">
              Your Bag Is Empty
            </h2>
            <p className="mt-2 max-w-md text-sm text-steel/80">
              Lock in solid 316L stainless steel chains, keepsake lockets, or heavyweight signet
              rings before checking out.
            </p>
            <Button to="/shop" variant="chrome" size="lg" className="mt-7">
              Browse Hardware <ArrowRight size={15} />
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Cart Items */}
            <div className="lg:col-span-8 space-y-6">
              {/* Free Shipping Bar */}
              <div className="border border-steel/20 bg-charcoal p-4">
                <div className="flex items-center gap-2.5 text-xs text-bone">
                  <Truck size={16} className="text-steel shrink-0" />
                  {amountToFreeShipping > 0 ? (
                    <span>
                      Add{' '}
                      <strong className="text-white">
                        {formatCurrency(amountToFreeShipping)}
                      </strong>{' '}
                      more to unlock <strong className="uppercase tracking-wider">Free Shipping</strong>
                    </span>
                  ) : (
                    <span>
                      Your order qualifies for{' '}
                      <strong className="uppercase tracking-wider text-white">
                        Free Insured Shipping
                      </strong>
                    </span>
                  )}
                </div>
                <div className="mt-3 h-1.5 w-full bg-ink">
                  <div
                    className="h-full bg-chrome transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Line Items Table / Cards */}
              <div className="divide-y divide-steel/20 border border-steel/20 bg-charcoal">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-6"
                  >
                    <Link
                      to={`/product/${item.slug}`}
                      className="h-24 w-24 shrink-0 border border-steel/20 bg-ink"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        width="96"
                        height="96"
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 space-y-1">
                      <span className="text-[10px] uppercase tracking-widest text-steel/70">
                        {item.category}
                      </span>
                      <Link
                        to={`/product/${item.slug}`}
                        className="block text-base font-medium text-bone hover:text-white"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs uppercase tracking-wider text-steel">
                        {item.optionLabel}: <strong className="text-bone">{item.selectedOption}</strong>
                      </p>
                      <p className="text-xs text-steel/75">
                        Unit Price: {formatCurrency(item.price)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-6 sm:justify-end">
                      <QuantitySelector
                        size="sm"
                        quantity={item.quantity}
                        onChange={(qty) => updateQuantity(item.key, qty)}
                      />

                      <div className="text-right min-w-[85px]">
                        <p className="text-base font-semibold text-bone">
                          {formatCurrency(item.price * item.quantity)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key, item.name)}
                        aria-label={`Remove ${item.name}`}
                        className="p-2 text-steel/65 transition-colors hover:text-red-400"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-steel hover:text-bone"
                >
                  <ArrowLeft size={14} /> Continue Shopping
                </Link>
              </div>
            </div>

            {/* Right: Order Summary + Coupon */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 border border-steel/25 bg-charcoal p-6 space-y-6">
                <h2 className="font-heading text-2xl uppercase tracking-wider text-bone border-b border-steel/20 pb-3">
                  Order Summary
                </h2>

                {/* Promo Code Input */}
                <div className="space-y-2">
                  <label
                    htmlFor="cart-coupon"
                    className="flex items-center justify-between text-xs uppercase tracking-widest text-steel"
                  >
                    <span>Promo Code</span>
                    <span className="text-[10px] text-steel/65">Try: TAPOUT10</span>
                  </label>

                  {coupon ? (
                    <div className="flex items-center justify-between border border-bone/50 bg-ink px-3.5 py-2.5 text-xs text-bone">
                      <span className="inline-flex items-center gap-2 font-semibold tracking-wider">
                        <Tag size={14} /> {coupon.code} ({coupon.percent}% OFF)
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          removeCoupon();
                          setCouponFeedback(null);
                        }}
                        aria-label="Remove coupon"
                        className="text-steel hover:text-red-400"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input
                        id="cart-coupon"
                        type="text"
                        value={couponInput}
                        onChange={(e) => {
                          setCouponInput(e.target.value);
                          if (couponFeedback) setCouponFeedback(null);
                        }}
                        placeholder="ENTER CODE"
                        className="flex-1 rounded-none border border-steel/35 bg-ink px-3.5 py-2.5 text-xs uppercase tracking-wider text-bone placeholder:text-steel/45 focus:border-accent focus:outline-none"
                      />
                      <Button type="submit" variant="dark" size="sm">
                        Apply
                      </Button>
                    </form>
                  )}

                  {couponFeedback && !coupon && (
                    <p
                      className={`text-xs ${
                        couponFeedback.ok ? 'text-bone' : 'text-red-400'
                      }`}
                    >
                      {couponFeedback.message}
                    </p>
                  )}
                </div>

                {/* Totals Breakdown */}
                <dl className="space-y-3 border-y border-steel/20 py-4 text-sm">
                  <div className="flex justify-between text-steel">
                    <dt>Subtotal</dt>
                    <dd className="text-bone font-medium">{formatCurrency(subtotal)}</dd>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-steel">
                      <dt>Discount ({coupon?.code})</dt>
                      <dd className="text-bone font-medium">
                        &minus;{formatCurrency(discountAmount)}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between text-steel">
                    <dt>Shipping</dt>
                    <dd className="text-bone font-medium">
                      {shippingCost === 0 ? 'FREE' : formatCurrency(shippingCost)}
                    </dd>
                  </div>
                </dl>

                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-bone">
                    Total Payable
                  </span>
                  <span className="text-2xl font-bold text-bone">
                    {formatCurrency(grandTotal)}
                  </span>
                </div>

                <Button to="/checkout" variant="chrome" size="lg" className="w-full">
                  Proceed to Checkout <ArrowRight size={15} />
                </Button>

                <p className="text-center text-[11px] text-steel/70">
                  100% Secure Checkout &bull; Easy 7-Day Returns
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
