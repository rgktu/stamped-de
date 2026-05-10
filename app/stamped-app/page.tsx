import type { Metadata } from "next";
import StampedAppContent from "./StampedAppContent";

export const metadata: Metadata = {
  title: "Stamped App installieren, Login, Dashboard & QR-Code",
  description:
    "Installiere die Stamped App: Login, Dashboard und QR-Code in einer App. Die digitale Stempelkarten-App für Cafés, Restaurants und Bäckereien, bald im App Store und bei Google Play.",
  alternates: { canonical: "/stamped-app" },
  openGraph: {
    title: "Stamped App installieren",
    description:
      "Stempel sammeln per QR-Code, Belohnungen freischalten, Stammgäste gewinnen, die Stamped App jetzt installieren.",
    url: "/stamped-app",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stamped App installieren",
    description:
      "Die digitale Stempelkarten-App für Cafés, Restaurants und Bäckereien.",
  },
};

export default function StampedAppPage() {
  return <StampedAppContent />;
}
