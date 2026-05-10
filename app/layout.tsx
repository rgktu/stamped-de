import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import CookieConsent from "@/components/CookieConsent";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stamped – Digitale Stempelkarten für moderne Gastronomie",
  description:
    "Stamped ersetzt altmodische Papierstempelkarten durch moderne digitale Kundenbindung — speziell für die Gastronomie. 5 Tage kostenlos testen.",
  keywords:
    "digitale Stempelkarten, Kundenbindung, Gastronomie, Loyalty, QR-Code, Stammgäste",
  openGraph: {
    title: "Stamped – Weniger Papier. Mehr Zukunft.",
    description:
      "Moderne digitale Kundenbindung für die Gastronomie.",
    locale: "de_DE",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
