import { SITE } from "@/lib/seo";

/* ──────────────────────────────────────────────────────────
   Reusable JSON-LD components, drop into any page <head>
   or anywhere in the tree (Next will inline server-side).
   ────────────────────────────────────────────────────────── */

function Ld({ id, data }: { id: string; data: Record<string, unknown> }) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** BreadcrumbList, drop on every sub-page for breadcrumb sitelinks. */
export function BreadcrumbsLd({
  items,
}: {
  /** Ordered crumbs, e.g. [{name:"Home",url:"/"},{name:"Lösungen",url:"/loesungen/cafes"}] */
  items: { name: string; url: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE.url}${item.url}`,
    })),
  };
  return <Ld id={`ld-breadcrumb-${items.map((i) => i.name).join("-")}`} data={data} />;
}

/** FAQPage, adds rich-result eligibility for FAQ accordions. */
export function FaqLd({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return <Ld id="ld-faq" data={data} />;
}

/** Article, for blog posts, eligible for Top Stories carousel. */
export function ArticleLd({
  title,
  description,
  slug,
  datePublished,
  dateModified,
  image,
  authorName = "Stamped",
}: {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  authorName?: string;
}) {
  const url = `${SITE.url}/blog/${slug}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: image ? [image.startsWith("http") ? image : `${SITE.url}${image}`] : undefined,
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: { "@type": "Person", name: authorName },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: { "@type": "ImageObject", url: `${SITE.url}/logo.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    inLanguage: SITE.defaultLocale,
  };
  return <Ld id={`ld-article-${slug}`} data={data} />;
}

/** Product / Service, for vertical landing pages. */
export function ServiceLd({
  name,
  description,
  url,
  audience,
}: {
  name: string;
  description: string;
  url: string;
  audience: string;
}) {
  const fullUrl = url.startsWith("http") ? url : `${SITE.url}${url}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: "Loyalty Program Software",
    provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
    areaServed: ["Germany", "Austria", "Switzerland", "Europe"],
    audience: { "@type": "BusinessAudience", audienceType: audience },
    url: fullUrl,
  };
  return <Ld id={`ld-service-${name}`} data={data} />;
}

/** WebPage schema for important static pages. */
export function WebPageLd({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  const fullUrl = url.startsWith("http") ? url : `${SITE.url}${url}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url: fullUrl,
    inLanguage: SITE.defaultLocale,
    isPartOf: {
      "@type": "WebSite",
      name: SITE.name,
      url: SITE.url,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/icon-512.png`,
      },
    },
  };
  return <Ld id={`ld-webpage-${url.replace(/[^a-z0-9]+/gi, "-") || "home"}`} data={data} />;
}
