import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import Button from '../components/ui/Button';
import SEOHead from '../components/ui/SEOHead';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'Order & Sizing Support',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Enter a valid email address.';
    }
    if (form.message.trim().length < 12) {
      next.message = 'Please share a few more details (at least 12 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', subject: 'Order & Sizing Support', message: '' });
  };

  return (
    <>
      <SEOHead
        fullTitle="Contact & Sizing Support | Tap Out Accessories"
        description="Contact Tap Out Accessories in Mumbai for chain length and ring sizing advice, order support, or 7-day size exchanges and returns."
        canonicalPath="/contact"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.25em] text-steel">Direct Line</p>
          <h1 className="mt-2 font-heading text-4xl uppercase tracking-wider text-bone sm:text-5xl">
            Contact The Vault
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-steel">
            Need help picking between a 20&Prime; and 22&Prime; Cuban link, checking ring sizing, or
            initiating a 7-day size exchange? Reach our Mumbai support desk directly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            {[
              {
                icon: Mail,
                label: 'Support Email',
                value: 'support@tapoutaccessories.in',
                sub: 'Replies within 6 business hours',
              },
              {
                icon: Phone,
                label: 'WhatsApp & Dispatch Desk',
                value: '+91 98204 51920',
                sub: 'Mon – Sat, 10:00 AM to 7:00 PM IST',
              },
              {
                icon: MapPin,
                label: 'Studio & Fulfillment Vault',
                value: 'Unit 14, Industrial Estate, Lower Parel, Mumbai 400013',
                sub: 'Dispatches daily across 28,000+ Indian pincodes',
              },
              {
                icon: Clock,
                label: 'Returns & Size Exchanges',
                value: '7-Day Hassle-Free Window',
                sub: 'Keep original matte-black hardware case & tag intact',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="flex items-start gap-4 border border-steel/20 bg-charcoal p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-steel/35 bg-ink text-bone">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-steel/75">
                      {card.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-bone">{card.value}</p>
                    <p className="mt-0.5 text-xs text-steel/80">{card.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="border border-steel/25 bg-charcoal p-6 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-10 text-center space-y-4"
                >
                  <CheckCircle2 size={38} className="mx-auto text-bone" />
                  <h2 className="font-heading text-3xl uppercase tracking-wider text-bone">
                    Message Received
                  </h2>
                  <p className="mx-auto max-w-md text-sm text-steel">
                    Our support specialist has logged your transmission and will respond to your
                    inbox within 6 business hours.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h2 className="font-heading text-2xl uppercase tracking-wider text-bone">
                    Send A Transmission
                  </h2>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cnt-name" className="block text-xs uppercase tracking-wider text-steel mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="cnt-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        placeholder="Rohan Deshmukh"
                        className="w-full rounded-none border border-steel/35 bg-ink px-3.5 py-2.5 text-sm text-bone placeholder:text-steel/40 focus:border-accent focus:outline-none"
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="cnt-email" className="block text-xs uppercase tracking-wider text-steel mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="cnt-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        placeholder="rohan@example.com"
                        className="w-full rounded-none border border-steel/35 bg-ink px-3.5 py-2.5 text-sm text-bone placeholder:text-steel/40 focus:border-accent focus:outline-none"
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cnt-subject" className="block text-xs uppercase tracking-wider text-steel mb-1.5">
                      Topic
                    </label>
                    <select
                      id="cnt-subject"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full rounded-none border border-steel/35 bg-ink px-3.5 py-2.5 text-sm text-bone focus:border-accent focus:outline-none"
                    >
                      <option value="Order & Sizing Support">Order &amp; Sizing Support</option>
                      <option value="7-Day Return / Exchange">7-Day Return / Exchange</option>
                      <option value="Editorial / Stylist Pull">Editorial / Stylist Pull</option>
                      <option value="Wholesale & Collaborations">Wholesale &amp; Collaborations</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="cnt-message" className="block text-xs uppercase tracking-wider text-steel mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="cnt-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: '' });
                      }}
                      placeholder="Include your Order ID if writing about an existing dispatch..."
                      className="w-full rounded-none border border-steel/35 bg-ink px-3.5 py-2.5 text-sm text-bone placeholder:text-steel/40 focus:border-accent focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                    )}
                  </div>

                  <Button type="submit" variant="chrome" size="lg" className="w-full sm:w-auto">
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
