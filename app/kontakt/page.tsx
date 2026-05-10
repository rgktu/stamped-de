import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import KontaktContent from "./KontaktContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Kontakt, Stamped App",
  description: "Kontaktieren Sie das Stamped-Team. Wir helfen Ihnen bei Fragen zu digitaler Stempelkarte, Setup, Preisen und Funktionen.",
  path: "/kontakt",
  keywords: ["Stamped Kontakt", "Stamped App Kontakt", "digitale Stempelkarte Beratung"],
});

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
