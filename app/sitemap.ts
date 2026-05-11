import { MetadataRoute } from 'next';
import { VERTICAL_SLUGS } from '@/lib/verticals';
import { CITY_SLUGS } from '@/lib/cities';
import { COMPARISON_SLUGS } from '@/lib/comparisons';
import { GLOSSARY_SLUGS } from '@/lib/glossary';
import { POSTS } from '@/lib/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://stampedapp.de';
  type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;

  // Primäre Seiten
  const mainPages = [
    { url: '', changeFrequency: 'daily', priority: 1.0 },
    { url: '/kunden', changeFrequency: 'weekly', priority: 0.85 },
    { url: '/gastronomie', changeFrequency: 'weekly', priority: 0.9 },
    { url: '/kontakt', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/stamped-app', changeFrequency: 'monthly', priority: 0.55 },
    { url: '/loesungen', changeFrequency: 'weekly', priority: 0.8 },
    { url: '/standorte', changeFrequency: 'weekly', priority: 0.8 },
    { url: '/vergleich', changeFrequency: 'weekly', priority: 0.8 },
    { url: '/presse', changeFrequency: 'monthly', priority: 0.7 },
    { url: '/blog', changeFrequency: 'daily', priority: 0.8 },
    { url: '/lexikon', changeFrequency: 'weekly', priority: 0.7 },
    { url: '/datenschutz', changeFrequency: 'monthly', priority: 0.3 },
    { url: '/impressum', changeFrequency: 'yearly', priority: 0.2 },
    { url: '/cookie-policy', changeFrequency: 'yearly', priority: 0.2 },
  ].map((page) => ({
    url: `${baseUrl}${page.url}`,
    lastModified: new Date(),
    changeFrequency: page.changeFrequency as ChangeFrequency,
    priority: page.priority,
  }));

  // Branchen-Lösungen (Verticals) - Hohe SEO Relevanz für Landingpages
  const verticalRoutes = VERTICAL_SLUGS.map((slug) => ({
    url: `${baseUrl}/loesungen/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  // Städte/Standorte - Wichtig für Local SEO
  const cityRoutes = CITY_SLUGS.map((slug) => ({
    url: `${baseUrl}/standorte/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // Vergleiche (Alternative Keywords)
  const comparisonRoutes = COMPARISON_SLUGS.map((slug) => ({
    url: `${baseUrl}/vergleich/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // Blog Posts (Topical Authority)
  const blogRoutes = POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.datePublished),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // Lexikon/Glossar (Informational Keywords)
  const glossaryRoutes = GLOSSARY_SLUGS.map((slug) => ({
    url: `${baseUrl}/lexikon/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));

  return [
    ...mainPages,
    ...verticalRoutes,
    ...cityRoutes,
    ...comparisonRoutes,
    ...blogRoutes,
    ...glossaryRoutes,
  ];
}
