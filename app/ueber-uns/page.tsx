import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UeberUnsContent from "./UeberUnsContent";

export const metadata: Metadata = {
  title: "Über uns – Stamped",
  description:
    "Lernen Sie das Team hinter Stamped kennen — Gründer und Manager, die digitale Kundenbindung für die Gastronomie neu denken.",
};

export default function UeberUnsPage() {
  return (
    <>
      <Navbar />
      <main>
        <UeberUnsContent />
      </main>
      <Footer />
    </>
  );
}
