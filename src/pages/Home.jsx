import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Droplets,
  Instagram,
  Quote,
  RotateCcw,
  Shield,
  Truck,
} from 'lucide-react';
import {
  categoryTiles,
  instagramGallery,
  products,
  testimonials,
} from '../data/products';
import {
  HOME_FAQS,
  LAST_UPDATED_DISPLAY,
  LAST_UPDATED_ISO,
  getCatalogComparisonRows,
  getFaqJsonLd,
} from '../data/seo';
import ProductCard from '../components/product/ProductCard';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Rating from '../components/ui/Rating';
import SEOHead from '../components/ui/SEOHead';
import Modal from '../components/ui/Modal';
import { ProductGridSkeleton } from '../components/ui/Skeleton';
import { useSimulatedLoading } from '../hooks/useSimulatedLoading';

const featuresList = [
  {
    icon: Shield,
    title: '316L Stainless Steel',
    desc: 'Surgical-grade solid steel core built for serious weight and zero skin irritation.',
  },
  {
    icon: Droplets,
    title: 'Tarnish & Water Resistant',
    desc: 'Engineered to survive sweat, monsoon humidity, and daily showers without fading.',
  },
  {
    icon: Truck,
    title: 'Free Shipping ₹1,999+',
    desc: 'Fast insured dispatch across India at zero extra delivery cost above ₹1,999.',
  },
  {
    icon: RotateCcw,
    title: '7-Day Easy Returns',
    desc: 'Hassle-free size swaps or returns within 7 days of doorstep delivery.',
  },
];

export default function Home() {
  const isLoading = useSimulatedLoading([], 280);
  const carouselRef = useRef(null);
  const [selectedShot, setSelectedShot] = useState(null);

  const bestSellers = products.filter((p) => p.badge === 'Best Seller');
  const newArrivals = products.filter((p) => p.isNew).reverse();
  const catalogRows = getCatalogComparisonRows();
  const faqSchema = getFaqJsonLd(HOME_FAQS);

  const scrollCarousel = (direction) => {
    if (!carouselRef.current) return;
    const scrollAmount = carouselRef.current.clientWidth * 0.78;
    carouselRef.current.scrollBy({
      left: direction === 'next' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <SEOHead
        fullTitle="316L Steel Chains, Rings & Bracelets | Tap Out Accessories"
        description="Shop heavyweight 316L stainless steel chains, rings, bracelets, keychains, and photo lockets at Tap Out Accessories. Free shipping in India above ₹1,999."
        canonicalPath="/"
        jsonLd={faqSchema}
      />

      {/* 1. FULL-WIDTH HERO */}
      <section className="relative min-h-[78vh] w-full overflow-hidden border-b border-steel/20 bg-ink flex items-center">
        {/* Studio Hero Photography + High-Contrast Dark Scrim */}
        <img
          src="/images/brand/hero-banner.webp"
          alt="Heavyweight 316L stainless steel chains, pendants, bracelets, and signet rings arranged on dark slate stone"
          width="1280"
          height="720"
          loading="eager"
          fetchpriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-65"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/50"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(192,192,192,0.14),transparent_55%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block border border-steel/60 bg-ink/85 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-bone backdrop-blur-sm">
              316L Surgical Grade Hardware
            </span>

            <h1 className="mt-6 font-heading text-5xl uppercase tracking-[0.06em] text-bone sm:text-7xl lg:text-8xl leading-[0.95]">
              TAP OUT <span className="bg-chrome bg-clip-text text-transparent">ACCESSORIES</span>
            </h1>

            <p className="mt-3 font-script text-4xl text-bone sm:text-5xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              Elevate Your Style
            </p>

            <p className="mt-5 text-sm sm:text-base font-medium uppercase tracking-[0.18em] sm:tracking-[0.24em] text-bone/95">
              Rings &bull; Bracelets &bull; Keychains &bull; Chains &bull; Tattoos (Coming Soon)
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button to="/shop" variant="outline" size="lg" className="border-bone bg-ink/70 px-8">
                SHOP NOW <span aria-hidden="true">&rarr;</span>
              </Button>
              <Button to="/chains" variant="dark" size="lg">
                Explore Chains
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY TILES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-steel">Core Divisions</p>
            <h2 className="mt-2 font-heading text-3xl uppercase tracking-wider text-bone sm:text-4xl">
              Shop By Category
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-steel transition-colors hover:text-bone"
          >
            View Complete Catalog <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categoryTiles.map((tile, idx) => (
            <motion.div
              key={tile.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <Link
                to={`/${tile.slug}`}
                className={`group relative block aspect-[4/5] w-full overflow-hidden border bg-charcoal transition-all duration-300 hover:shadow-silver-glow-strong ${
                  tile.comingSoon
                    ? 'border-[#9B0000]/70 hover:border-red-400'
                    : 'border-steel/25 hover:border-bone'
                }`}
              >
                <img
                  src={tile.image}
                  alt={`${tile.title} collection — ${tile.subtitle}`}
                  width="540"
                  height="675"
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                    tile.comingSoon ? 'opacity-80' : ''
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                {tile.badge && (
                  <div className="absolute left-4 top-4 z-10">
                    <Badge variant={tile.badge}>{tile.badge}</Badge>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <span
                    className={`text-[10px] uppercase tracking-[0.25em] ${
                      tile.comingSoon ? 'font-semibold text-red-400' : 'text-steel'
                    }`}
                  >
                    {tile.countLabel}
                  </span>
                  <h3 className="mt-1 font-heading text-3xl uppercase tracking-wider text-bone">
                    {tile.title}
                  </h3>
                  <p className="mt-1 text-xs text-steel/85">{tile.subtitle}</p>
                  <span className="mt-4 inline-flex items-center gap-2 border-b border-bone/70 pb-1 text-[11px] font-semibold uppercase tracking-widest text-bone transition-transform group-hover:translate-x-1">
                    {tile.comingSoon ? 'Coming Soon — Notify Me' : `Explore ${tile.title}`}{' '}
                    <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. BEST SELLERS GRID */}
      <section className="border-t border-steel/15 bg-charcoal/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-steel">Most Demanded</p>
              <h2 className="mt-2 font-heading text-3xl uppercase tracking-wider text-bone sm:text-4xl">
                Best Sellers
              </h2>
            </div>
            <Button to="/shop" variant="outline" size="sm">
              Shop All Best Sellers
            </Button>
          </div>

          {isLoading ? (
            <ProductGridSkeleton count={3} columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" />
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {bestSellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. BRAND STATEMENT BANNER */}
      <section className="relative overflow-hidden border-y border-steel/25 bg-ink py-20 sm:py-28">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(192,192,192,0.14),transparent_65%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-steel">The Tap Out Creed</p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mt-4 font-heading text-4xl uppercase tracking-wider text-bone sm:text-6xl leading-tight"
          >
            &ldquo;Built for those who never back down.&rdquo;
          </motion.h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-steel/85">
            No hollow links. No brass cores that stain your skin green after one humid night. Every
            piece is milled from solid 316L stainless steel to carry uncompromising presence day
            after day.
          </p>
          <div className="mt-8 flex justify-center">
            <Button to="/about" variant="chrome" size="lg">
              Read Our Story <ArrowRight size={15} />
            </Button>
          </div>
        </div>
      </section>

      {/* 5. NEW ARRIVALS HORIZONTAL CAROUSEL (SCROLL-SNAP) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-steel">Fresh Off The Bench</p>
            <h2 className="mt-2 font-heading text-3xl uppercase tracking-wider text-bone sm:text-4xl">
              New Arrivals
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel('prev')}
              aria-label="Scroll new arrivals left"
              className="flex h-11 w-11 items-center justify-center border border-steel/35 bg-charcoal text-steel transition-colors hover:border-bone hover:text-bone"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel('next')}
              aria-label="Scroll new arrivals right"
              className="flex h-11 w-11 items-center justify-center border border-steel/35 bg-charcoal text-steel transition-colors hover:border-bone hover:text-bone"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {newArrivals.map((product) => (
            <div
              key={product.id}
              className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* 6. FEATURES STRIP */}
      <section className="border-y border-steel/20 bg-charcoal py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuresList.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="flex items-start gap-4 border border-steel/15 bg-ink p-5 transition-colors hover:border-steel/45"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-steel/35 bg-charcoal text-bone">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg uppercase tracking-wider text-bone">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-steel/80">{feat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6.5. MATERIAL, SIZING & CATALOG COMPARISON GUIDE (EXTRACTABLE STRUCTURE) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 gap-8 border border-steel/20 bg-charcoal/70 p-6 sm:p-10 lg:grid-cols-2">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.25em] text-steel">Material Guide</p>
            <h2 className="font-heading text-2xl uppercase tracking-wider text-bone sm:text-3xl">
              Why 316L Stainless Steel &amp; PVD Matter
            </h2>
            <p className="text-sm leading-relaxed text-steel/90">
              Every chain, signet ring, bracelet, keychain, and photo locket at Tap Out Accessories
              starts with solid 316L stainless steel rather than hollow brass or zinc alloy.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-sm text-bone/90">
              <li>Solid 316L surgical-grade steel cores resist sweat, rain, and daily wear.</li>
              <li>5x vacuum PVD 18K gold and matte black coatings resist flaking and skin stains.</li>
              <li>Hypoallergenic nickel-free finishes engineered for 24/7 streetwear rotation.</li>
              <li>Free insured shipping across India above ₹1,999 with 7-day returns and exchanges.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs uppercase tracking-[0.25em] text-steel">Catalog At A Glance</p>
              <span className="text-[11px] uppercase tracking-wider text-steel/75">
                Updated{' '}
                <time dateTime={LAST_UPDATED_ISO} className="text-bone">
                  {LAST_UPDATED_DISPLAY}
                </time>
              </span>
            </div>
            <h2 className="font-heading text-2xl uppercase tracking-wider text-bone sm:text-3xl">
              Categories, Pricing &amp; Sizing Overview
            </h2>
            <div className="overflow-x-auto border border-steel/20 bg-ink">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-steel/25 bg-charcoal text-bone uppercase tracking-wider">
                    <th className="p-3">Category</th>
                    <th className="p-3">Price Range</th>
                    <th className="p-3">Sizing</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-steel/15 text-steel">
                  {catalogRows.map((row) => (
                    <tr key={row.slug}>
                      <td className="p-3 font-semibold text-bone">
                        <Link to={row.path} className="hover:underline underline-offset-4">
                          {row.name}
                        </Link>
                      </td>
                      <td className="p-3 text-bone/90">{row.priceRange}</td>
                      <td className="p-3">{row.sizing}</td>
                      <td className="p-3">
                        <span
                          className={
                            row.status === 'Coming Soon'
                              ? 'font-semibold text-red-400'
                              : 'text-steel'
                          }
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6.75. FREQUENTLY ASKED QUESTIONS (MATCHES FAQPage JSON-LD) */}
      <section className="border-t border-steel/15 bg-charcoal/35 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-steel">Quick Answers</p>
            <h2 className="mt-2 font-heading text-3xl uppercase tracking-wider text-bone sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {HOME_FAQS.map((item) => (
              <article
                key={item.question}
                className="border border-steel/20 bg-charcoal p-6 space-y-2.5"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-bone">
                  {item.question}
                </h3>
                <p className="text-sm leading-relaxed text-steel/90">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-steel">Verified Street Checks</p>
          <h2 className="mt-2 font-heading text-3xl uppercase tracking-wider text-bone sm:text-4xl">
            Worn By The Unbreakable
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="flex flex-col justify-between border border-steel/20 bg-charcoal p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Rating value={item.rating} />
                  <Quote size={20} className="text-steel/30" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-bone/90">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-6 border-t border-steel/15 pt-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-bone">
                  {item.name} <span className="text-steel/60">&mdash; {item.city}</span>
                </p>
                <p className="mt-1 text-[11px] text-steel/75">Verified Buyer &bull; {item.product}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* 8. INSTAGRAM-STYLE GALLERY GRID */}
      <section className="border-t border-steel/15 bg-charcoal/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-steel">@TAPOUTACCESSORIES</p>
              <h2 className="mt-2 font-heading text-3xl uppercase tracking-wider text-bone sm:text-4xl">
                In Heavy Rotation
              </h2>
            </div>
            <p className="text-xs uppercase tracking-widest text-steel/80">
              Tag <span className="text-bone">#TAPOUTACCESSORIES</span> to get featured
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {instagramGallery.map((shot) => (
              <button
                key={shot.id}
                type="button"
                onClick={() => setSelectedShot(shot)}
                aria-label={`View community look by ${shot.handle}`}
                className="group relative aspect-square overflow-hidden border border-steel/20 bg-ink text-left"
              >
                <img
                  src={shot.image}
                  alt={`${shot.caption} styled by ${shot.handle}`}
                  width="400"
                  height="400"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink/75 p-3 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Instagram size={20} className="text-bone" />
                  <span className="mt-2 text-[11px] font-semibold tracking-wider text-bone">
                    {shot.handle}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Community Look Modal */}
      <Modal
        isOpen={Boolean(selectedShot)}
        onClose={() => setSelectedShot(null)}
        title={selectedShot?.handle || 'Community Look'}
      >
        {selectedShot && (
          <div className="space-y-4">
            <img
              src={selectedShot.image}
              alt={selectedShot.caption}
              width="600"
              height="600"
              className="aspect-square w-full border border-steel/20 object-cover"
            />
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-steel">{selectedShot.caption}</p>
              <Button
                to="/shop"
                variant="chrome"
                size="sm"
                onClick={() => setSelectedShot(null)}
              >
                Shop Look
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
