import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import CookieConsent from "@/components/CookieConsent";
import { SITE } from "@/lib/seo";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Stamped App, Digitale Stempelkarte für die Gastronomie",
    template: "%s · Stamped App",
  },
  description:
    "Stamped App: Die digitale Stempelkarte für Cafés, Restaurants, Bäckereien, Friseure, Beauty Salons & Fitnessstudios. Stempel sammeln per QR-Code, Belohnungen einlösen, Stammkunden gewinnen. Jetzt kostenlos testen.",
  keywords: [
    "Stamped App",
    "Stamped",
    "Stampedapp",
    "digitale Stempelkarte",
    "Stempelkarten App",
    "Online Stempelkarte",
    "Kundenkarten App",
    "Loyalty App",
    "Loyalty Card App",
    "Digital Stamp Card",
    "Rewards App",
    "Bonuskarten App",
    "Kundenbindungs App",
    "Stempelkarte digital",
    "QR-Code Stempelkarte",
    "Stammkunden App",
    "Café Loyalty Programm",
    "Restaurant Treueprogramm",
    "Bäckerei Stempelkarte",
    "Friseur Kundenkarte App",
    "Beauty Salon Loyalty",
    "Fitnessstudio App",
    "Customer Retention App",
    "Coffee Loyalty App",
    "Gastronomie Software",
    "DSGVO Loyalty App",
    "Treuekarte App Deutschland",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  applicationName: SITE.name,
  category: "business",
  alternates: {
    canonical: "/",
    languages: {
      "de-DE": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: SITE.url,
    siteName: SITE.name,
    title: "Stamped App, Digitale Stempelkarte für die Gastronomie",
    description:
      "Mit der Stamped App ersetzen Cafés, Restaurants, Bäckereien und kleine Betriebe Papierstempelkarten durch eine moderne digitale Lösung. Mehr Stammgäste, weniger Aufwand.",
    images: [
      {
        url: SITE.ogImage,
        width: 1200,
        height: 630,
        alt: "Stamped App, Digitale Stempelkarte für die Gastronomie",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stamped App, Digitale Stempelkarten für die Gastronomie",
    description:
      "Stempel sammeln per QR-Code. Belohnungen freischalten. Stammgäste gewinnen.",
    images: [SITE.twitterImage],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // TODO: paste tokens once Search Console / Bing properties are verified
    // google: "PASTE_GOOGLE_TOKEN",
    // other: { "msvalidate.01": "PASTE_BING_TOKEN" },
  },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5B3A29",
};

/* ──────────────────────────────────────────────────────────
   Site-wide JSON-LD: Organization + WebSite + SoftwareApp
   Page-specific schemas (Breadcrumb, FAQ, Article, Service)
   are emitted from the respective pages via components/seo/JsonLd.
   ────────────────────────────────────────────────────────── */
const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.legalName,
  alternateName: ["Stamped App", "Stampedapp"],
  url: SITE.url,
  logo: `${SITE.url}/logo.png`,
  description:
    "Stamped ist die digitale Stempelkarten-App für Gastronomie und kleine Betriebe, moderne Kundenbindung per QR-Code.",
  sameAs: [SITE.socials.linkedin, SITE.socials.instagram],
  contactPoint: {
    "@type": "ContactPoint",
    email: SITE.contactEmail,
    contactType: "customer support",
    availableLanguage: ["de", "en"],
    areaServed: ["DE", "AT", "CH"],
  },
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  alternateName: ["Stamped", "Stampedapp"],
  url: SITE.url,
  inLanguage: "de-DE",
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE.url}/?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const softwareAppLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Stamped App",
  applicationCategory: "BusinessApplication",
  operatingSystem: "iOS, Android, Web",
  description:
    "Die Stamped App ist die digitale Stempelkarte für Cafés, Restaurants, Bäckereien, Friseure und kleine Betriebe. Stempel sammeln per QR-Code, Belohnungen freischalten, Stammkunden gewinnen.",
  url: SITE.url,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "EUR",
    description: "5 Tage kostenlos testen, ohne Kreditkarte",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "12",
  },
  featureList: [
    "Digitale Stempelkarten",
    "QR-Code Scan",
    "Push-Benachrichtigungen",
    "Echtzeit-Analysen",
    "Mehrere Standorte",
    "DSGVO-konform",
    "Eigenes Branding",
    "Kundenkarten Verwaltung",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${geist.variable} h-full`}>
      <head>
        <Script
          id="ld-organization"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
        <Script
          id="ld-website"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
        <Script
          id="ld-software"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
