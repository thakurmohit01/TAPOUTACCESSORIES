import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Trash2, Truck } from 'lucide-react';
import Drawer from '../ui/Drawer';
import Button from '../ui/Button';
import QuantitySelector from '../ui/QuantitySelector';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatCurrency';

export default function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    amountToFreeShipping,
    freeShippingThreshold,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const progressPercent = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  return (
    <Drawer
      isOpen={isCartOpen}
      onClose={closeCart}
      title={`Your Bag (${totalItems})`}
      side="right"
      footer={
        items.length > 0 ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="uppercase tracking-widest text-xs text-steel">Subtotal</span>
              <span className="text-lg font-semibold text-bone">
                {formatCurrency(subtotal)}
              </span>
            </div>
            <p className="text-[11px] text-steel/70">
              Shipping and promo codes calculated at cart & checkout.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Button
                to="/cart"
                variant="outline"
                onClick={closeCart}
                className="w-full"
              >
                View Cart
              </Button>
              <Button
                to="/checkout"
                variant="chrome"
                onClick={closeCart}
                className="w-full"
              >
                Checkout <ArrowRight size={14} />
              </Button>
            </div>
          </div>
        ) : null
      }
    >
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center py-14 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center border border-steel/25 bg-ink text-steel">
            <ShoppingBag size={26} />
          </div>
          <h3 className="font-heading text-2xl uppercase tracking-wider text-bone">
            Your bag is empty
          </h3>
          <p className="mt-2 max-w-xs text-sm text-steel/80">
            Explore heavyweight 316L stainless steel chains, lockets, and signet rings.
          </p>
          <Button
            to="/shop"
            variant="chrome"
            onClick={closeCart}
            className="mt-6"
          >
            Explore Hardware <ArrowRight size={15} />
          </Button>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Free Shipping Progress Indicator */}
          <div className="border border-steel/20 bg-ink p-3.5">
            <div className="flex items-center gap-2 text-xs text-bone">
              <Truck size={15} className="text-steel shrink-0" />
              {amountToFreeShipping > 0 ? (
                <span>
                  Add{' '}
                  <strong className="text-white">
                    {formatCurrency(amountToFreeShipping)}
                  </strong>{' '}
                  more for <span className="uppercase tracking-wider">Free Shipping</span>
                </span>
              ) : (
                <span className="font-medium text-bone">
                  Unlocked <strong className="uppercase tracking-wider">Free Express Shipping</strong>
                </span>
              )}
            </div>
            <div className="mt-2.5 h-1.5 w-full bg-charcoal-light">
              <div
                className="h-full bg-chrome transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Line Items */}
          <ul className="divide-y divide-steel/15">
            {items.map((item) => (
              <li key={item.key} className="flex gap-4 py-4">
                <Link
                  to={`/product/${item.slug}`}
                  onClick={closeCart}
                  className="shrink-0 border border-steel/20 bg-ink"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    width="84"
                    height="84"
                    loading="lazy"
                    className="h-20 w-20 object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="block truncate text-sm font-medium text-bone hover:text-white"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-0.5 text-[11px] uppercase tracking-wider text-steel/75">
                        {item.optionLabel}: <span className="text-bone">{item.selectedOption}</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key, item.name)}
                      aria-label={`Remove ${item.name} from bag`}
                      className="p-1 text-steel/60 transition-colors hover:text-red-400"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <QuantitySelector
                      size="sm"
                      quantity={item.quantity}
                      onChange={(qty) => updateQuantity(item.key, qty)}
                    />
                    <span className="text-sm font-semibold text-bone">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Drawer>
  );
}
