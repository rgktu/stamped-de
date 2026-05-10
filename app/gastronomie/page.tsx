import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StoreButtons from "@/components/sections/StoreButtons";
import GastronomieContent from "./GastronomieContent";

export const metadata: Metadata = {
  title: "Für Gastronomie, Stamped",
  description: "Stamped gibt Gastronomiebetrieben ein komplettes System zur digitalen Kundenbindung. Mehr Stammgäste, weniger Aufwand, für die gesamte Gastronomie.",
};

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
