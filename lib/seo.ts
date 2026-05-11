/**
 * Central SEO configuration for Stamped App.
 * One source of truth — change domain / brand tokens here.
 */

import type { Metadata } from "next";

export const SITE = {
  url: "https://stampedapp.de",
  name: "Stamped App",
  legalName: "Stamped",
  brand: "Stamped",
  defaultLocale: "de-DE",
  contactEmail: "hallo@stampedapp.de",
  socials: {
    instagram: "https://www.instagram.com/stampedapp_official/",
    tiktok: "https://www.tiktok.com/@stampedapp_official",
    youtube: "https://www.youtube.com/@Stamped-app",
  },
  ogImage: "/og-image.png",
  twitterImage: "/og-image.png",
} as const;

/**
 * Build a complete `Metadata` object for a sub-page with sensible defaults
 * — every page that calls this gets unique title/description/canonical/OG.
 */
export function buildMetadata(args: {
  title: string;
  description: string;
  /** Path including leading slash, e.g. "/loesungen/cafes" */
  path: string;
  /** Optional override OG image (path or absolute URL) */
  ogImage?: string;
  /** If false, page won't be indexed (use for utility pages) */
  index?: boolean;
  /** Optional keyword string */
  keywords?: string[];
}): Metadata {
  const { title, description, path, ogImage = SITE.ogImage, index = true, keywords } = args;
  const canonical = path === "/" ? "/" : path.replace(/\/$/, "");

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
      languages: {
        "de-DE": canonical,
        // English buildout target — alias becomes `/en${path}` once i18n is shipped.
        // "en-US": `/en${canonical}`,
      },
    },
    openGraph: {
      type: "website",
      locale: "de_DE",
      siteName: SITE.name,
      url: canonical,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index,
      follow: true,
      googleBot: {
        index,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
