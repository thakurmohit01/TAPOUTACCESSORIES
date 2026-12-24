import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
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
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState({ submitted: false, error: '' });

  const bestSellers = products.filter((p) => p.badge === 'Best Seller');
  const newArrivals = products.filter((p) => p.isNew).reverse();

  const scrollCarousel = (direction) => {
    if (!carouselRef.current) return;
    const scrollAmount = carouselRef.current.clientWidth * 0.78;
    carouselRef.current.scrollBy({
      left: direction === 'next' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    });
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      setNewsletterStatus({
        submitted: false,
        error: 'Please enter a valid email address.',
      });
      return;
    }
    setNewsletterStatus({ submitted: true, error: '' });
    setNewsletterEmail('');
  };

  return (
    <>
      <SEOHead
        title="Your Style. Your Vibe. — Rings, Bracelets, Keychains, Chains & Tattoos"
        description="TAP OUT ACCESSORIES crafts bold 316L stainless steel rings, bracelets, keychains, pendants, and chains. Tattoos collection coming soon."
      />

      {/* 1. FULL-WIDTH HERO */}
      <section className="relative min-h-[82vh] w-full overflow-hidden border-b border-steel/20 bg-ink flex items-center">
        {/* Studio Hero Photography + Dark Metallic Gradient Overlay */}
        <img
          src="/images/brand/hero-banner.jpg"
          alt="Heavyweight 316L stainless steel chains, pendants, and signet rings on dark slate"
          width="1920"
          height="1080"
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(192,192,192,0.16),transparent_55%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <span className="inline-block border border-steel/40 bg-charcoal/80 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.25em] text-steel backdrop-blur-sm">
              316L Surgical Grade Hardware
            </span>

            <h1 className="mt-6 font-heading text-5xl uppercase tracking-[0.06em] text-bone sm:text-7xl lg:text-8xl leading-[0.95]">
              TAP OUT <span className="bg-chrome bg-clip-text text-transparent">ACCESSORIES</span>
            </h1>

            <p className="mt-3 font-script text-4xl text-steel sm:text-5xl">
              Elevate Your Style
            </p>

            <p className="mt-5 text-xs sm:text-sm font-medium uppercase tracking-[0.3em] text-steel/90">
              Rings &bull; Bracelets &bull; Keychains &bull; Chains &bull; Tattoos (Coming Soon)
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button to="/shop" variant="outline" size="lg" className="border-bone/80 px-9">
                SHOP NOW <span aria-hidden="true">&rarr;</span>
              </Button>
              <Button to="/shop?category=chains" variant="ghost" size="lg">
                Explore Chains
              </Button>
            </div>
          </motion.div>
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
                to={`/shop?category=${tile.slug}`}
                className={`group relative block aspect-[4/5] w-full overflow-hidden border bg-charcoal transition-all duration-300 hover:shadow-silver-glow-strong ${
                  tile.comingSoon
                    ? 'border-[#9B0000]/70 hover:border-red-400'
                    : 'border-steel/25 hover:border-bone'
                }`}
              >
                <img
                  src={tile.image}
                  alt={tile.title}
                  width="900"
                  height="1100"
                  loading="lazy"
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
              className="flex h-10 w-10 items-center justify-center border border-steel/35 bg-charcoal text-steel transition-colors hover:border-bone hover:text-bone"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel('next')}
              aria-label="Scroll new arrivals right"
              className="flex h-10 w-10 items-center justify-center border border-steel/35 bg-charcoal text-steel transition-colors hover:border-bone hover:text-bone"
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
                  alt={shot.caption}
                  width="600"
                  height="600"
                  loading="lazy"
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

      {/* 9. NEWSLETTER SIGNUP WITH SUCCESS STATE */}
      <section className="border-t border-steel/20 bg-ink py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <span className="text-xs uppercase tracking-[0.28em] text-steel">
            Vault Dispatch
          </span>
          <h2 className="mt-2 font-heading text-3xl uppercase tracking-wider text-bone sm:text-5xl">
            Unlock 10% Off Your First Drop
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-steel/80">
            Join the inner roster for limited small-batch steel drops, restock alerts, and instant
            welcome code access.
          </p>

          {newsletterStatus.submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto mt-8 flex max-w-md items-center justify-center gap-3 border border-steel/45 bg-charcoal px-6 py-4 text-sm text-bone shadow-silver-glow"
            >
              <CheckCircle2 size={18} className="text-bone shrink-0" />
              <span>
                Welcome to the roster. Apply code <strong className="tracking-wider">TAPOUT10</strong> at checkout.
              </span>
            </motion.div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="mx-auto mt-8 max-w-lg"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-0">
                <label htmlFor="home-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="home-newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterStatus.error) {
                      setNewsletterStatus({ submitted: false, error: '' });
                    }
                  }}
                  placeholder="ENTER YOUR EMAIL ADDRESS"
                  className="flex-1 rounded-none border border-steel/40 bg-charcoal px-4 py-3.5 text-xs tracking-wider text-bone placeholder:text-steel/45 focus:border-accent focus:outline-none"
                />
                <Button type="submit" variant="chrome" size="lg" className="sm:border-l-0">
                  Claim 10% Off
                </Button>
              </div>
              {newsletterStatus.error && (
                <p className="mt-2 text-left text-xs text-red-400">
                  {newsletterStatus.error}
                </p>
              )}
            </form>
          )}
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
