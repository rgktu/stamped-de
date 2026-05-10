import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Partners from "@/components/sections/Partners";
import Problem from "@/components/sections/Problem";
import Solution from "@/components/sections/Solution";
import Features from "@/components/sections/Features";
import AppPreview from "@/components/sections/AppPreview";
import Restaurant from "@/components/sections/Restaurant";
import Customer from "@/components/sections/Customer";
import Testkunde from "@/components/sections/Testkunde";
import Testimonials from "@/components/sections/Testimonials";
import FinalCTA from "@/components/sections/FinalCTA";
import { FaqLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Stamped App, Digitale Stempelkarte für die Gastronomie",
  description:
    "Die Stamped App ist die digitale Stempelkarte für Cafés, Restaurants, Bäckereien und kleine Betriebe. Stempel sammeln per QR-Code, Belohnungen freischalten, Stammkunden gewinnen. Jetzt 5 Tage kostenlos testen.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Stamped App, Digitale Stempelkarte für die Gastronomie",
    description:
      "Stempel sammeln per QR-Code. Belohnungen einlösen. Stammkunden gewinnen. Die Stamped App für moderne Gastronomie.",
    url: "/",
    type: "website",
  },
};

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
      <FaqLd faqs={homepageFaqs} />
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <Problem />
        <Solution />
        <Features />
        <AppPreview />
        <Restaurant />
        <Customer />
        <Testkunde />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
