import { Link } from 'react-router-dom';
import SEOHead from '../components/ui/SEOHead';
import { LAST_UPDATED_DISPLAY, LAST_UPDATED_ISO, getBreadcrumbJsonLd } from '../data/seo';

// TODO: Have this privacy policy reviewed by legal counsel before enabling live payment gateways.
export default function Privacy() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy' },
  ]);

  return (
    <>
      <SEOHead
        fullTitle="Privacy Policy | Tap Out Accessories"
        description="Read how Tap Out Accessories handles contact messages, order details, newsletter signups, and local browser storage for your cart and wishlist."
        canonicalPath="/privacy"
        jsonLd={breadcrumbSchema}
      />

      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="border-b border-steel/20 pb-6">
          <p className="text-xs uppercase tracking-[0.25em] text-steel">Trust &amp; Governance</p>
          <h1 className="mt-2 font-heading text-4xl uppercase tracking-wider text-bone sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-xs uppercase tracking-widest text-steel/80">
            Last updated:{' '}
            <time dateTime={LAST_UPDATED_ISO} className="text-bone font-medium">
              {LAST_UPDATED_DISPLAY}
            </time>{' '}
            &bull; Published by Tap Out Accessories (Mumbai, India)
          </p>
        </div>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-steel">
          <section className="space-y-3">
            <h2 className="font-heading text-2xl uppercase tracking-wider text-bone">
              1. Information We Collect
            </h2>
            <p>
              When you contact our support desk, subscribe to launch alerts, or submit an order
              request on Tap Out Accessories, we collect only the details you directly enter:
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-bone/90">
              <li>Contact details such as your name, email address, and Indian mobile number.</li>
              <li>Shipping address details (street, landmark, city, state, and 6-digit pincode).</li>
              <li>Order preferences including item sizes, chain lengths, and promo codes.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-2xl uppercase tracking-wider text-bone">
              2. Browser Storage &amp; Cookies
            </h2>
            <p>
              We use local browser storage (`localStorage`) strictly to preserve your shopping bag
              items and saved wishlist between visits. We do not sell personal browsing profiles to
              third-party ad networks.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-2xl uppercase tracking-wider text-bone">
              3. How We Use Your Information
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-bone/90">
              <li>To fulfill orders, arrange courier delivery across India, and process 7-day size exchanges or returns.</li>
              <li>To answer sizing or order inquiries sent through our Contact page.</li>
              <li>To send drop notifications when you opt in to newsletter or Tattoos Collection alerts.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-2xl uppercase tracking-wider text-bone">
              4. Contact &amp; Data Requests
            </h2>
            <p>
              To request correction or deletion of your contact or order information, email{' '}
              <a
                href="mailto:support@tapoutaccessories.in"
                className="text-bone underline underline-offset-4 hover:text-white"
              >
                support@tapoutaccessories.in
              </a>{' '}
              or call +91 98204 51920. Our studio and fulfillment address is Unit 14, Industrial
              Estate, Lower Parel, Mumbai 400013, India.
            </p>
            <p className="pt-2">
              <Link
                to="/contact"
                className="text-xs uppercase tracking-widest text-bone underline underline-offset-4 hover:text-white"
              >
                Visit our Contact page &rarr;
              </Link>
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
