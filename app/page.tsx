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
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import { FaqLd, WebPageLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { homepageFaqs } from "@/lib/homepage-faqs";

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
        <FAQ />
        <FinalCTA />
      </div>
      <Footer />
    </>
  );
}
