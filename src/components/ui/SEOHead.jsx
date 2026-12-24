import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import {
  DEFAULT_OG_IMAGE,
  LAST_UPDATED_TIMESTAMP,
  SITE_NAME,
  SITE_URL,
  getOnlineStoreJsonLd,
  getWebPageJsonLd,
} from '../../data/seo';

const onlineStoreSchema = getOnlineStoreJsonLd();

export default function SEOHead({
  title,
  fullTitle,
  description = 'Heavyweight 316L stainless steel chains, rings, bracelets, keychains, and lockets built for everyday streetwear. Free shipping in India above ₹1,999.',
  canonicalPath,
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  noindex = false,
  jsonLd = null,
}) {
  const location = useLocation();

  const resolvedTitle =
    fullTitle ||
    (title
      ? title.length + ` | ${SITE_NAME}`.length <= 60
        ? `${title} | ${SITE_NAME}`
        : `${title} | Tap Out`
      : '316L Steel Chains, Rings & Bracelets | Tap Out Accessories');

  const rawPath = canonicalPath !== undefined ? canonicalPath : location.pathname;
  const cleanPath = rawPath === '/' ? '' : rawPath.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_URL}${cleanPath || '/'}`;
  const absoluteImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  const webPageSchema = getWebPageJsonLd({
    title: resolvedTitle,
    description,
    canonicalUrl,
  });

  const extraSchemas = Array.isArray(jsonLd)
    ? jsonLd.filter(Boolean)
    : jsonLd
      ? [jsonLd]
      : [];

  return (
    <Helmet>
      <title>{resolvedTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />
      <link rel="canonical" href={canonicalUrl} />
      <link rel="alternate" hrefLang="en-IN" href={canonicalUrl} />
      <link rel="alternate" hrefLang="x-default" href={canonicalUrl} />

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={resolvedTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="article:modified_time" content={LAST_UPDATED_TIMESTAMP} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={resolvedTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage} />

      <script type="application/ld+json">{JSON.stringify(onlineStoreSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
      {extraSchemas.map((schema, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
