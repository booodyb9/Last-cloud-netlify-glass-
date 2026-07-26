import { Helmet } from 'react-helmet-async';
import { useSiteSettings } from '../contexts/SiteSettingsContext';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  path?: string;
  structuredData?: object;
}

export default function SEO({ title, description, keywords, image, path = '', structuredData }: SEOProps) {
  const settings = useSiteSettings();

  const pageTitle = title || settings.seo_default_title;
  const pageDescription = description || settings.seo_default_description;
  const pageKeywords = keywords || settings.seo_default_keywords;
  const baseUrl = settings.site_domain || '';
  const url = `${baseUrl}${path}`;
  const ogImage = image || `${baseUrl}/og-image.jpg`;

  const defaultStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'شركة زجاج الرياض',
    image: ogImage,
    description: pageDescription,
    url: baseUrl,
    telephone: settings.phone,
    address: { '@type': 'PostalAddress', addressLocality: 'الرياض', addressCountry: 'SA' },
  };

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content={pageKeywords} />
      <meta name="author" content="شركة زجاج الرياض" />
      {settings.google_site_verification && (
        <meta name="google-site-verification" content={settings.google_site_verification} />
      )}

      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="شركة زجاج الرياض" />
      <meta property="og:locale" content="ar_SA" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={ogImage} />

      {baseUrl && <link rel="canonical" href={url} />}
      <script type="application/ld+json">{JSON.stringify(structuredData || defaultStructuredData)}</script>
    </Helmet>
  );
}
