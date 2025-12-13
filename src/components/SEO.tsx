import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  type?: string;
  image?: string;
}

const SEO = ({
  title,
  description,
  canonical,
  type = "website",
  image = "/og-image.png",
}: SEOProps) => {
  const siteTitle = "TrendGrid - IT Consultancy";
  const fullTitle = title === "Home" ? siteTitle : `${title} | ${siteTitle}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="author" content="TrendGrid" />
      <link rel="canonical" href={canonical || window.location.href} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="TrendGrid" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Additional SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="keywords" content="IT consultancy, web development, cybersecurity, system architecture, Kenya, Nairobi, TrendGrid" />
    </Helmet>
  );
};

export default SEO;
