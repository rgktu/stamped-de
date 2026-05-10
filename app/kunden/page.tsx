import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StoreButtons from "@/components/sections/StoreButtons";
import KundenContent from "./KundenContent";

export const metadata: Metadata = {
  title: "Für Kunden, Stamped",
  description: "Mit Stamped sammeln Sie digitale Stempel in Ihren Lieblings-Gastronomiebetrieben. Immer dabei, nie verloren.",
};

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
