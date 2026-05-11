import type { Metadata } from "next";
import StampedAppContent from "./StampedAppContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "App installieren, Login, Dashboard & QR-Code",
  description:
    "Installiere die digitale Stempelkarten-App: Login, Dashboard und QR-Code für Betriebe. Die Hauptseite von Stamped findest du auf der Startseite.",
  path: "/stamped-app",
  keywords: ["App installieren", "digitale Stempelkarte App", "Online Stempelkarte", "QR-Code Stempelkarte"],
});

export default function StampedAppPage() {
  return <StampedAppContent />;
}
