import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Partners from "@/components/sections/Partners";
import Problem from "@/components/sections/Problem";
import Solution from "@/components/sections/Solution";
import Features from "@/components/sections/Features";
import AppPreview from "@/components/sections/AppPreview";
import SocialMedia from "@/components/sections/SocialMedia";
import Restaurant from "@/components/sections/Restaurant";
import Customer from "@/components/sections/Customer";
import Testkunde from "@/components/sections/Testkunde";
import Testimonials from "@/components/sections/Testimonials";
import FinalCTA from "@/components/sections/FinalCTA";
import { FaqLd, WebPageLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Stamped App, Digitale Stempelkarten & Online-Stempelkarten",
  description: "Stamped App ist die Startseite für digitale Stempelkarten, Online-Stempelkarten und Kundenbindung per QR-Code für Cafés, Restaurants und lokale Betriebe.",
  path: "/",
  keywords: [
    "Stamped App",
    "digitale Stempelkarte",
    "digitale Stempelkarten Gastronomie",
    "Kundenbindung Gastronomie",
    "Stempelkarte App",
    "QR-Code Stempelkarte",
    "Loyalty App",
    "Treueprogramm Restaurant",
    "Kundenkarten App",
  ],
});

const homepageFaqs = [
  {
    question: "Was ist die Stamped App?",
    answer:
      "Die Stamped App ist die digitale Stempelkarte für Gastronomie und kleine Betriebe. Gäste sammeln Stempel per QR-Code und schalten Belohnungen automatisch frei, ohne Papier, ohne Hardware.",
  },
  {
    question: "Für wen ist die Stamped App geeignet?",
    answer:
      "Für Cafés, Restaurants, Bäckereien, Friseure, Beauty Salons, Fitnessstudios und alle kleinen Betriebe, die Stammkundenbindung digital, einfach und DSGVO-konform umsetzen wollen.",
  },
  {
    question: "Was kostet die Stamped App?",
    answer:
      "Du startest 5 Tage komplett kostenlos, ohne Kreditkarte. Danach gibt es transparente, monatlich kündbare Pläne ab 19 € pro Monat.",
  },
  {
    question: "Brauche ich Hardware für die Stamped App?",
    answer:
      "Nein. Du druckst einfach deinen QR-Code aus oder zeigst ihn auf Tablet/Smartphone. Es ist keine Kassen-Integration nötig.",
  },
  {
    question: "Ist die Stamped App DSGVO-konform?",
    answer:
      "Ja. Alle Daten werden ausschließlich auf europäischen Servern verarbeitet. Stamped ist vollständig DSGVO-konform, inklusive Auftragsverarbeitungsvertrag (AVV) auf Wunsch.",
  },
  {
    question: "Kann ich die Stamped App ohne App-Download für Gäste nutzen?",
    answer:
      "Ja, Gäste scannen den QR-Code und gelangen direkt zur Stempelkarte im Browser. Optional können sie die Stamped App auch installieren.",
  },
];

export default function Startseite() {
  return (
    <>
      <WebPageLd
        name="Stamped App Startseite"
        description="Startseite der Stamped App für digitale Stempelkarten, Online-Stempelkarten und Kundenbindung per QR-Code."
        url="/"
      />
      <FaqLd faqs={homepageFaqs} />
      <Navbar />
      <div>
        <Hero />
        <Partners />
        <Problem />
        <Solution />
        <Features />
        <AppPreview />
        <SocialMedia />
        <Restaurant />
        <Customer />
        <Testkunde />
        <Testimonials />
        <FinalCTA />
      </div>
      <Footer />
    </>
  );
}
