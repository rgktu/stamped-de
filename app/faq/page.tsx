import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import FAQHero from "./FAQHero";

export const metadata: Metadata = {
  title: "Häufige Fragen – Stamped",
  description: "Antworten auf häufige Fragen zu Stamped — Setup, Preise, Datenschutz, Abonnement und mehr.",
};

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <main>
        <FAQHero />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
