import Script from "next/script";
import { SITE } from "@/lib/seo";

/**
 * LocalBusiness schema for city pages.
 */
export function LocalBusinessLd({
  city,
  region,
  url,
  description,
}: {
  city: string;
  region: string;
  url: string;
  description: string;
}) {
  const fullUrl = url.startsWith("http") ? url : `${SITE.url}${url}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${SITE.name} ${city}`,
    description,
    url: fullUrl,
    image: `${SITE.url}/logo.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: city,
      addressRegion: region,
      addressCountry: "DE",
    },
    areaServed: { "@type": "City", name: city },
    priceRange: "€",
    parentOrganization: { "@type": "Organization", name: SITE.legalName, url: SITE.url },
  };
  return (
    <Script
      id={`ld-localbusiness-${city.toLowerCase()}`}
      type="application/ld+json"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** DefinedTerm schema for glossary entries. */
export function DefinedTermLd({
  term,
  description,
  url,
}: {
  term: string;
  description: string;
  url: string;
}) {
  const fullUrl = url.startsWith("http") ? url : `${SITE.url}${url}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: term,
    description,
    url: fullUrl,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: "Stamped Lexikon",
      url: `${SITE.url}/lexikon`,
    },
  };
  return (
    <Script
      id={`ld-definedterm-${term.toLowerCase().replace(/\s+/g, "-")}`}
      type="application/ld+json"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
