import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";
import { CITY_SLUGS } from "@/lib/cities";
import { COMPARISON_SLUGS } from "@/lib/comparisons";
import { GLOSSARY_SLUGS } from "@/lib/glossary";
import { POSTS } from "@/lib/blog";

const verticals = [
  "cafes",
  "restaurants",
  "baeckereien",
  "friseure",
  "beauty-salons",
  "fitnessstudios",
  "kleinunternehmen",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = (path: string) => `${SITE.url}${path}`;

  const core: MetadataRoute.Sitemap = [
    { url: url("/"), lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: url("/stamped-app"), lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: url("/gastronomie"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: url("/kunden"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: url("/loesungen"), lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: url("/standorte"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/vergleich"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/lexikon"), lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: url("/blog"), lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: url("/ueber-uns"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url("/kontakt"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];

  const verticalEntries: MetadataRoute.Sitemap = verticals.map((slug) => ({
    url: url(`/loesungen/${slug}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const cityEntries: MetadataRoute.Sitemap = CITY_SLUGS.map((slug) => ({
    url: url(`/standorte/${slug}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  const comparisonEntries: MetadataRoute.Sitemap = COMPARISON_SLUGS.map((slug) => ({
    url: url(`/vergleich/${slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const glossaryEntries: MetadataRoute.Sitemap = GLOSSARY_SLUGS.map((slug) => ({
    url: url(`/lexikon/${slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  const blogEntries: MetadataRoute.Sitemap = POSTS.map((p) => ({
    url: url(`/blog/${p.slug}`),
    lastModified: new Date(p.datePublished),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const legal: MetadataRoute.Sitemap = [
    { url: url("/datenschutz"), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: url("/impressum"), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: url("/cookie-policy"), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  return [
    ...core,
    ...verticalEntries,
    ...cityEntries,
    ...comparisonEntries,
    ...glossaryEntries,
    ...blogEntries,
    ...legal,
  ];
}
