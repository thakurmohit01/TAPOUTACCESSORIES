import { Helmet } from 'react-helmet-async';

export default function SEOHead({
  title,
  description = 'Heavyweight 316L stainless steel chains, lockets, and rings built for bold everyday streetwear. Free shipping across India on orders above ₹1,999.',
}) {
  const fullTitle = title
    ? `${title} | TAP OUT ACCESSORIES`
    : 'TAP OUT ACCESSORIES | Elevate Your Style';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
    </Helmet>
  );
}
