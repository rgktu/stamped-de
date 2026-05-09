import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FinalCTA from "@/components/sections/FinalCTA";
import KundenContent from "./KundenContent";

export const metadata: Metadata = {
  title: "Für Kunden – Stamped",
  description: "Mit Stamped sammeln Sie digitale Stempel in Ihren Lieblings-Gastronomiebetrieben. Immer dabei, nie verloren.",
};

export default function KundenPage() {
  return (
    <>
      <Navbar />
      <main>
        <KundenContent />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
