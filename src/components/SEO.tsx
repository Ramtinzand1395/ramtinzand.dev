import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../constants/site';

export const SEO = () => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    jobTitle: siteConfig.title,
    url: siteConfig.url,
    email: siteConfig.email,
    knowsAbout: ['React', 'Node.js', 'TypeScript', 'UI/UX', 'Full Stack Development'],
  };

  return (
    <Helmet>
      <title>{siteConfig.name} | {siteConfig.title}</title>
      <meta name="description" content={siteConfig.description} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={siteConfig.url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={`${siteConfig.name} | ${siteConfig.title}`} />
      <meta property="og:description" content={siteConfig.description} />
      <meta property="og:url" content={siteConfig.url} />
      <meta property="og:locale" content="fa_IR" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`${siteConfig.name} | ${siteConfig.title}`} />
      <meta name="twitter:description" content={siteConfig.description} />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
};
