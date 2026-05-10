import type { Metadata } from "next";
import StampedAppContent from "./StampedAppContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Stamped App installieren, Login, Dashboard & QR-Code",
  description:
    "Installiere die Stamped App: Login, Dashboard und QR-Code. Die digitale Stempelkarten-App für Gastronomie, bald im App Store und Google Play.",
  path: "/stamped-app",
  keywords: ["Stamped App installieren", "digitale Stempelkarte App", "Online Stempelkarte", "QR-Code Stempelkarte"],
});

export default function StampedAppPage() {
  return <StampedAppContent />;
}
