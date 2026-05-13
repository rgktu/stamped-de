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
  description: "Die moderne Loyalty-Lösung für Gastronomie. Digitale Stempelkarten per QR-Code für Cafés, Restaurants, Bäckereien, Bars, Imbisse und Eisdielen.",
  keywords: [
    "Kundenbindung Gastronomie",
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
    "Bar Loyalty App",
    "Imbiss Treueprogramm",
    "Foodtruck Stempelkarte",
    "Eisdiele Treuekarte",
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

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",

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
        url: "/og-image.png",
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
    images: ["/og-image.png"],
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

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.legalName,
  alternateName: ["Stamped App", "Stampedapp"],
  url: SITE.url,
  logo: `${SITE.url}/icon-512.png`,
  description:
    "Stamped ist die digitale Stempelkarten-App für Gastronomie und kleine Betriebe, moderne Kundenbindung per QR-Code.",
  sameAs: [SITE.socials.instagram, SITE.socials.tiktok, SITE.socials.youtube],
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
  alternateName: ["Stamped", "Stampedapp", "Stamped App Startseite"],
  url: SITE.url,
  inLanguage: "de-DE",
};

const softwareAppLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Stamped App",
  applicationCategory: "BusinessApplication",
  operatingSystem: "iOS, Android, Web",
  description:
    "Die Stamped App ist die digitale Stempelkarte für Cafés, Restaurants, Bäckereien, Bars, Imbisse, Foodtrucks und Eisdielen. Stempel sammeln per QR-Code, Belohnungen freischalten, Stammkunden gewinnen.",
  url: SITE.url,
  image: `${SITE.url}/og-image.png`,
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

const siteNavigationLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Stamped App Hauptnavigation",
  itemListElement: [
    { "@type": "SiteNavigationElement", position: 1, name: "Startseite", url: SITE.url },
    { "@type": "SiteNavigationElement", position: 2, name: "Kontakt", url: `${SITE.url}/kontakt` },
    { "@type": "SiteNavigationElement", position: 3, name: "Kunden", url: `${SITE.url}/kunden` },
    { "@type": "SiteNavigationElement", position: 4, name: "Gastronomie", url: `${SITE.url}/gastronomie` },
    { "@type": "SiteNavigationElement", position: 5, name: "Stamped App", url: `${SITE.url}/stamped-app` },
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
        <script
          id="ld-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
        <script
          id="ld-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
        <script
          id="ld-software"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppLd) }}
        />
        <script
          id="ld-site-navigation"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavigationLd) }}
        />
      </head>
      <body className={`${geist.variable} min-h-full flex flex-col antialiased`}>
        <Script
          id="google-analytics"
          src="https://www.googletagmanager.com/gtag/js?id=G-2CWGQX39VX"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics-config"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-2CWGQX39VX');
            `,
          }}
        />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <CookieConsent />
      </body>
    </html>
  );
}
