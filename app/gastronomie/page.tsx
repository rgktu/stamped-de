import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FinalCTA from "@/components/sections/FinalCTA";
import GastronomieContent from "./GastronomieContent";

export const metadata: Metadata = {
  title: "Für Gastronomie – Stamped",
  description: "Stamped gibt Gastronomiebetrieben ein komplettes System zur digitalen Kundenbindung. Mehr Stammgäste, weniger Aufwand — für die gesamte Gastronomie.",
};

export default function GastronomiePage() {
  return (
    <>
      <Navbar />
      <main>
        <GastronomieContent />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
