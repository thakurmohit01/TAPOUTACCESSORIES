import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Lock,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatCurrency';
import Button from '../components/ui/Button';
import SEOHead from '../components/ui/SEOHead';

const indianStates = [
  'Maharashtra',
  'Delhi NCR',
  'Karnataka',
  'Telangana',
  'Tamil Nadu',
  'Gujarat',
  'Rajasthan',
  'Uttar Pradesh',
  'West Bengal',
  'Punjab',
  'Kerala',
  'Haryana',
];

export default function Checkout() {
  const {
    items,
    coupon,
    subtotal,
    discountAmount,
    shippingCost,
    clearCart,
  } = useCart();

  const [form, setForm] = useState({
    email: '',
    phone: '',
    fullName: '',
    address: '',
    landmark: '',
    city: '',
    state: 'Maharashtra',
    pincode: '',
    shippingMethod: 'standard',
    paymentMethod: 'upi',
  });

  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const expressExtra = form.shippingMethod === 'express' ? 149 : 0;
  const effectiveShipping = form.shippingMethod === 'express' ? 149 : shippingCost;
  const finalPayable = Math.max(0, subtotal - discountAmount) + effectiveShipping;

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address for order tracking.';
    }
    if (!/^[6-9][0-9]{9}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (form.fullName.trim().length < 3) {
      nextErrors.fullName = 'Enter recipient full name.';
    }
    if (form.address.trim().length < 8) {
      nextErrors.address = 'Enter complete street and building address.';
    }
    if (form.city.trim().length < 2) {
      nextErrors.city = 'Enter your city.';
    }
    if (!/^[1-9][0-9]{5}$/.test(form.pincode.trim())) {
      nextErrors.pincode = 'Enter a valid 6-digit Indian pincode.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const fakeId = `TOA-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedOrder({
      orderId: fakeId,
      customer: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      destination: `${form.address.trim()}, ${form.city.trim()}, ${form.state} - ${form.pincode.trim()}`,
      paymentMethod:
        form.paymentMethod === 'upi'
          ? 'UPI Instant Pay'
          : form.paymentMethod === 'card'
          ? 'Credit / Debit Card'
          : 'Cash on Delivery (COD)',
      items: [...items],
      totalPaid: finalPayable,
      expressExtra,
    });
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ORDER CONFIRMED SUCCESS SCREEN
  if (confirmedOrder) {
    return (
      <>
        <SEOHead
          fullTitle="Order Confirmed | Tap Out Accessories"
          description="Your Tap Out Accessories order confirmation summary."
          canonicalPath="/checkout"
          noindex
        />
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="border border-steel/40 bg-charcoal p-6 sm:p-10 shadow-silver-glow-strong"
          >
            <div className="flex items-center gap-3 text-bone">
              <CheckCircle2 size={32} className="text-bone shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-steel">
                  Vault Dispatch Locked
                </p>
                <h1 className="font-heading text-3xl uppercase tracking-wider text-bone sm:text-4xl">
                  Order Confirmed
                </h1>
              </div>
            </div>

            <div className="mt-6 border border-steel/25 bg-ink p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <span className="text-xs uppercase tracking-widest text-steel">Order ID</span>
              <span className="font-heading text-xl tracking-widest text-bone">
                {confirmedOrder.orderId}
              </span>
            </div>

            <div className="mt-6 space-y-3 text-sm text-steel">
              <p>
                Confirmation sent to <strong className="text-bone">{confirmedOrder.email}</strong>{' '}
                and SMS alerts enabled for <strong className="text-bone">+91 {confirmedOrder.phone}</strong>.
              </p>
              <p>
                <span className="text-xs uppercase tracking-widest text-steel/75 block">
                  Shipping To
                </span>
                <span className="text-bone">{confirmedOrder.customer}</span> &mdash;{' '}
                {confirmedOrder.destination}
              </p>
              <p>
                <span className="text-xs uppercase tracking-widest text-steel/75 block">
                  Payment Mode
                </span>
                <span className="text-bone">{confirmedOrder.paymentMethod}</span>
              </p>
            </div>

            <div className="mt-6 border-t border-steel/20 pt-5">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-bone mb-3">
                Items in Dispatch ({confirmedOrder.items.length})
              </h2>
              <ul className="divide-y divide-steel/15 text-xs">
                {confirmedOrder.items.map((item) => (
                  <li key={item.key} className="flex justify-between py-2.5 text-steel">
                    <span>
                      <strong className="text-bone">{item.name}</strong> ({item.selectedOption}) &times;{' '}
                      {item.quantity}
                    </span>
                    <span className="text-bone font-medium">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex justify-between border-t border-steel/25 pt-4 text-base font-bold text-bone">
                <span>Total Order Amount</span>
                <span>{formatCurrency(confirmedOrder.totalPaid)}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/shop" variant="chrome" size="lg" className="flex-1">
                Continue Shopping
              </Button>
              <Button to="/" variant="outline" size="lg">
                Back to Home
              </Button>
            </div>
          </motion.div>
        </div>
      </>
    );
  }

  // EMPTY BAG FALLBACK
  if (items.length === 0) {
    return (
      <>
        <SEOHead
          fullTitle="Checkout | Tap Out Accessories"
          description="Complete your Tap Out Accessories checkout with UPI, card, or Cash on Delivery across India."
          canonicalPath="/checkout"
          noindex
        />
        <div className="mx-auto max-w-xl px-4 py-20 text-center">
          <h1 className="font-heading text-3xl uppercase tracking-wider text-bone">
            Nothing To Check Out Yet
          </h1>
          <p className="mt-2 text-sm text-steel">
            Your shopping bag is currently empty. Add hardware from the catalog first.
          </p>
          <Button to="/shop" variant="chrome" className="mt-6">
            Return to Shop
          </Button>
        </div>
      </>
    );
  }

  return (
    <>
      <SEOHead
        fullTitle="Secure Checkout | Tap Out Accessories"
        description="Complete your Tap Out Accessories checkout with UPI, card, or Cash on Delivery across India."
        canonicalPath="/checkout"
        noindex
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-steel hover:text-bone"
          >
            <ArrowLeft size={14} /> Back to Bag
          </Link>
          <h1 className="mt-3 font-heading text-4xl uppercase tracking-wider text-bone sm:text-5xl">
            Secure Checkout
          </h1>
        </div>

        <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Form Sections */}
          <div className="lg:col-span-7 space-y-8">
            {/* 1. Contact */}
            <section className="border border-steel/20 bg-charcoal p-6 space-y-4">
              <h2 className="font-heading text-xl uppercase tracking-wider text-bone">
                1. Contact Details
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="chk-email" className="block text-xs uppercase tracking-wider text-steel mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="arjun@example.com"
                    className="w-full rounded-none border border-steel/35 bg-ink px-3.5 py-2.5 text-sm text-bone placeholder:text-steel/40 focus:border-accent focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="chk-phone" className="block text-xs uppercase tracking-wider text-steel mb-1.5">
                    Mobile Number (+91) *
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value.replace(/\D/g, ''))}
                    aria-invalid={Boolean(errors.phone)}
                    placeholder="9876543210"
                    className="w-full rounded-none border border-steel/35 bg-ink px-3.5 py-2.5 text-sm text-bone placeholder:text-steel/40 focus:border-accent focus:outline-none"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
                </div>
              </div>
            </section>

            {/* 2. Shipping Address */}
            <section className="border border-steel/20 bg-charcoal p-6 space-y-4">
              <h2 className="font-heading text-xl uppercase tracking-wider text-bone">
                2. Shipping Address
              </h2>

              <div>
                <label htmlFor="chk-name" className="block text-xs uppercase tracking-wider text-steel mb-1.5">
                  Full Name *
                </label>
                <input
                  id="chk-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  placeholder="Arjun Malhotra"
                  className="w-full rounded-none border border-steel/35 bg-ink px-3.5 py-2.5 text-sm text-bone placeholder:text-steel/40 focus:border-accent focus:outline-none"
                />
                {errors.fullName && <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="chk-address" className="block text-xs uppercase tracking-wider text-steel mb-1.5">
                  Street Address / House No. *
                </label>
                <input
                  id="chk-address"
                  type="text"
                  value={form.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  aria-invalid={Boolean(errors.address)}
                  placeholder="Flat 402, Onyx Residency, Linking Road"
                  className="w-full rounded-none border border-steel/35 bg-ink px-3.5 py-2.5 text-sm text-bone placeholder:text-steel/40 focus:border-accent focus:outline-none"
                />
                {errors.address && <p className="mt-1 text-xs text-red-400">{errors.address}</p>}
              </div>

              <div>
                <label htmlFor="chk-landmark" className="block text-xs uppercase tracking-wider text-steel mb-1.5">
                  Apartment / Landmark (Optional)
                </label>
                <input
                  id="chk-landmark"
                  type="text"
                  value={form.landmark}
                  onChange={(e) => handleChange('landmark', e.target.value)}
                  placeholder="Near Bandra Gymkhana"
                  className="w-full rounded-none border border-steel/35 bg-ink px-3.5 py-2.5 text-sm text-bone placeholder:text-steel/40 focus:border-accent focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="chk-city" className="block text-xs uppercase tracking-wider text-steel mb-1.5">
                    City *
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                    aria-invalid={Boolean(errors.city)}
                    placeholder="Mumbai"
                    className="w-full rounded-none border border-steel/35 bg-ink px-3.5 py-2.5 text-sm text-bone placeholder:text-steel/40 focus:border-accent focus:outline-none"
                  />
                  {errors.city && <p className="mt-1 text-xs text-red-400">{errors.city}</p>}
                </div>

                <div>
                  <label htmlFor="chk-state" className="block text-xs uppercase tracking-wider text-steel mb-1.5">
                    State *
                  </label>
                  <select
                    id="chk-state"
                    value={form.state}
                    onChange={(e) => handleChange('state', e.target.value)}
                    className="w-full rounded-none border border-steel/35 bg-ink px-3 py-2.5 text-sm text-bone focus:border-accent focus:outline-none"
                  >
                    {indianStates.map((st) => (
                      <option key={st} value={st} className="bg-charcoal">
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="chk-pincode" className="block text-xs uppercase tracking-wider text-steel mb-1.5">
                    Pincode *
                  </label>
                  <input
                    id="chk-pincode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={form.pincode}
                    onChange={(e) => handleChange('pincode', e.target.value.replace(/\D/g, ''))}
                    aria-invalid={Boolean(errors.pincode)}
                    placeholder="400050"
                    className="w-full rounded-none border border-steel/35 bg-ink px-3.5 py-2.5 text-sm text-bone placeholder:text-steel/40 focus:border-accent focus:outline-none"
                  />
                  {errors.pincode && <p className="mt-1 text-xs text-red-400">{errors.pincode}</p>}
                </div>
              </div>
            </section>

            {/* 3. Shipping Method */}
            <section className="border border-steel/20 bg-charcoal p-6 space-y-3">
              <h2 className="font-heading text-xl uppercase tracking-wider text-bone">
                3. Shipping Method
              </h2>

              <label
                className={`flex cursor-pointer items-center justify-between border p-4 transition-all ${
                  form.shippingMethod === 'standard'
                    ? 'border-bone bg-ink'
                    : 'border-steel/20 bg-ink/50 hover:border-steel/45'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shippingMethod"
                    value="standard"
                    checked={form.shippingMethod === 'standard'}
                    onChange={() => handleChange('shippingMethod', 'standard')}
                    className="accent-bone"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-bone">
                      Standard Insured Courier (3–5 Business Days)
                    </p>
                    <p className="text-xs text-steel/75">Free on orders above ₹1,999</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-bone">
                  {shippingCost === 0 ? 'FREE' : formatCurrency(shippingCost)}
                </span>
              </label>

              <label
                className={`flex cursor-pointer items-center justify-between border p-4 transition-all ${
                  form.shippingMethod === 'express'
                    ? 'border-bone bg-ink'
                    : 'border-steel/20 bg-ink/50 hover:border-steel/45'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shippingMethod"
                    value="express"
                    checked={form.shippingMethod === 'express'}
                    onChange={() => handleChange('shippingMethod', 'express')}
                    className="accent-bone"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-bone">
                      Priority Air Dispatch (1–2 Business Days)
                    </p>
                    <p className="text-xs text-steel/75">Direct air-cargo priority handling</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-bone">{formatCurrency(149)}</span>
              </label>
            </section>

            {/* 4. Payment Method (Visual Only) */}
            <section className="border border-steel/20 bg-charcoal p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-xl uppercase tracking-wider text-bone">
                  4. Payment Method
                </h2>
                <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-steel/75">
                  <Lock size={12} /> Demo Checkout
                </span>
              </div>

              {[
                {
                  id: 'upi',
                  title: 'UPI (GPay, PhonePe, Paytm, Cred)',
                  subtitle: 'Instant zero-fee verification (Visual Mock)',
                  icon: Smartphone,
                },
                {
                  id: 'card',
                  title: 'Credit / Debit Card (Visa, Mastercard, RuPay)',
                  subtitle: '256-bit encrypted card gateway (Visual Mock)',
                  icon: CreditCard,
                },
                {
                  id: 'cod',
                  title: 'Cash on Delivery (Pay at Doorstep)',
                  subtitle: 'Pay via Cash or UPI QR on delivery',
                  icon: Wallet,
                },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = form.paymentMethod === opt.id;
                return (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-center gap-3 border p-4 transition-all ${
                      active
                        ? 'border-bone bg-ink'
                        : 'border-steel/20 bg-ink/50 hover:border-steel/45'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={opt.id}
                      checked={active}
                      onChange={() => handleChange('paymentMethod', opt.id)}
                      className="accent-bone"
                    />
                    <Icon size={18} className="text-steel shrink-0" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-bone">
                        {opt.title}
                      </p>
                      <p className="text-xs text-steel/75">{opt.subtitle}</p>
                    </div>
                  </label>
                );
              })}
            </section>
          </div>

          {/* Right Order Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-28 border border-steel/25 bg-charcoal p-6 space-y-6">
              <h2 className="font-heading text-2xl uppercase tracking-wider text-bone border-b border-steel/20 pb-3">
                Order Summary
              </h2>

              <ul className="divide-y divide-steel/15 max-h-80 overflow-y-auto pr-1">
                {items.map((item) => (
                  <li key={item.key} className="flex items-center gap-3.5 py-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      width="60"
                      height="60"
                      className="h-14 w-14 shrink-0 border border-steel/20 object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-xs font-semibold text-bone">{item.name}</p>
                      <p className="text-[11px] text-steel/75">
                        {item.optionLabel}: {item.selectedOption} &times; {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-bone">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="space-y-2.5 border-y border-steel/20 py-4 text-sm">
                <div className="flex justify-between text-steel">
                  <dt>Subtotal</dt>
                  <dd className="text-bone">{formatCurrency(subtotal)}</dd>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-steel">
                    <dt>Promo ({coupon?.code})</dt>
                    <dd className="text-bone">&minus;{formatCurrency(discountAmount)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-steel">
                  <dt>Shipping</dt>
                  <dd className="text-bone">
                    {effectiveShipping === 0 ? 'FREE' : formatCurrency(effectiveShipping)}
                  </dd>
                </div>
              </dl>

              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-bone">
                  Total Payable
                </span>
                <span className="text-2xl font-bold text-bone">
                  {formatCurrency(finalPayable)}
                </span>
              </div>

              <Button type="submit" variant="chrome" size="lg" className="w-full">
                Place Order &bull; {formatCurrency(finalPayable)}
              </Button>
            </div>
          </aside>
        </form>
      </div>
    </>
  );
}
