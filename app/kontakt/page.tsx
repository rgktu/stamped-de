import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import KontaktContent from "./KontaktContent";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbsLd, FaqLd, WebPageLd } from "@/components/seo/JsonLd";
import { contactFaqs } from "@/lib/contact-faqs";

export const metadata: Metadata = buildMetadata({
  title: "Kontakt, Stamped App für digitale Stempelkarten",
  description:
    "Kontaktieren Sie Stamped für Online Stempelkarten, digitale Stempelkarten, Demo, Setup und Kundenbindung per QR-Code.",
  path: "/kontakt",
  keywords: [
    "Stamped Kontakt",
    "StampedApp Kontakt",
    "Stamped App Kontakt",
    "Online Stempelkarten Beratung",
    "digitale Stempelkarten Beratung",
    "digitale Stempelkarte Demo",
  ],
});

export default function KontaktPage() {
  return (
    <>
      <WebPageLd
        name="Kontakt, Stamped App"
        description="Kontaktseite der Stamped App für Beratung zu Online Stempelkarten, digitalen Stempelkarten und Kundenbindung per QR-Code."
        url="/kontakt"
      />
      <BreadcrumbsLd
        items={[
          { name: "Startseite", url: "/" },
          { name: "Kontakt", url: "/kontakt" },
        ]}
      />
      <FaqLd faqs={contactFaqs} />
      <Navbar />
      <main>
        <KontaktContent />
      </main>
      <Footer />
    </>
  );
}
