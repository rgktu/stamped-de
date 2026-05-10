import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UeberUnsContent from "./UeberUnsContent";
import { BreadcrumbsLd, WebPageLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";

const description =
  "Lernen Sie das Team hinter Stamped kennen, Gründer und Manager, die digitale Kundenbindung für die Gastronomie neu denken.";

export const metadata: Metadata = buildMetadata({
  title: "Über uns, Stamped App",
  description:
    description,
  path: "/ueber-uns",
  keywords: ["Stamped Team", "Stamped Gründer", "digitale Kundenbindung Gastronomie", "Stamped App Unternehmen"],
});

export default function UeberUnsPage() {
  return (
    <>
      <BreadcrumbsLd
        items={[
          { name: "Start", url: "/" },
          { name: "Über uns", url: "/ueber-uns" },
        ]}
      />
      <WebPageLd name="Über uns, Stamped App" description={description} url="/ueber-uns" />
      <Navbar />
      <main>
        <UeberUnsContent />
      </main>
      <Footer />
    </>
  );
}
