import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StoreButtons from "@/components/sections/StoreButtons";
import KundenContent from "./KundenContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Für Kunden, digitale Stempel sammeln mit Stamped",
  description: "Mit Stamped sammeln Kunden digitale Stempel in Cafés, Restaurants und Lieblingsbetrieben. Die Online Stempelkarte ist immer dabei und nie verloren.",
  path: "/kunden",
  keywords: ["digitale Stempelkarte Kunden", "Stempel sammeln App", "Online Stempelkarte", "Stamped Kunden"],
});

export default function KundenPage() {
  return (
    <>
      <Navbar />
      <main>
        <KundenContent />
        <StoreButtons
          title="Stamped App jetzt holen."
          subtitle="Die digitale Stempelkarte für deine Lieblings-Cafés, -Bäckereien und -Restaurants, kostenlos im App Store und bei Google Play."
        />
      </main>
      <Footer />
    </>
  );
}
