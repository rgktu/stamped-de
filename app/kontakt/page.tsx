import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import KontaktContent from "./KontaktContent";

export const metadata: Metadata = {
  title: "Kontakt – Stamped",
  description: "Kontaktieren Sie das Stamped-Team. Wir helfen Ihnen bei Fragen zu Setup, Preisen und Funktionen.",
};

export default function KontaktPage() {
  return (
    <>
      <Navbar />
      <main>
        <KontaktContent />
      </main>
      <Footer />
    </>
  );
}
