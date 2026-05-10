import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StoreButtons from "@/components/sections/StoreButtons";
import GastronomieContent from "./GastronomieContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Digitale Stempelkarte für Gastronomie, Stamped App",
  description: "Stamped gibt Gastronomiebetrieben ein komplettes System für digitale Stempelkarten, Online Stempelkarten und Kundenbindung per QR-Code.",
  path: "/gastronomie",
  keywords: ["digitale Stempelkarte Gastronomie", "Online Stempelkarte Restaurant", "Kundenbindung Gastronomie", "Stamped Gastronomie"],
});

export default function GastronomiePage() {
  return (
    <>
      <Navbar />
      <main>
        <GastronomieContent />
        <StoreButtons
          title="Stamped App für deinen Betrieb."
          subtitle="In wenigen Minuten startklar, installiere die Stamped App im App Store oder bei Google Play."
        />
      </main>
      <Footer />
    </>
  );
}
