import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GLOSSARY, GLOSSARY_SLUGS } from "@/lib/glossary";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbsLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Lexikon, alle Begriffe rund um Loyalty und digitale Stempelkarten",
  description:
    "Stamped Lexikon: Digitale Stempelkarte, Loyalty-Programm, Customer Retention, DSGVO und mehr. Verständlich erklärt für Cafés, Restaurants und kleine Betriebe.",
  path: "/lexikon",
  keywords: [
    "Loyalty Lexikon",
    "Stempelkarte erklärt",
    "Digitale Stempelkarte Definition",
    "Customer Retention Glossar",
  ],
});

export default function LexikonPage() {
  const sorted = [...GLOSSARY_SLUGS].sort((a, b) => GLOSSARY[a].term.localeCompare(GLOSSARY[b].term, "de"));
  return (
    <>
      <BreadcrumbsLd
        items={[
          { name: "Start", url: "/" },
          { name: "Lexikon", url: "/lexikon" },
        ]}
      />
      <Navbar />
      <main>
        <section
          className="relative pt-32 pb-16 overflow-hidden text-center"
          style={{
            background:
              "radial-gradient(ellipse 1100px 600px at 50% 30%, #FFFBF5 0%, #FBF4E8 50%, #F4E9D6 100%)",
          }}
        >
          <div className="relative max-w-3xl mx-auto px-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-cream-50/90 text-coffee-800 border border-coffee-300/60 backdrop-blur-sm shadow-warm mb-6">
              Lexikon
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-coffee-950 tracking-[-0.02em] leading-[1.05] mb-5">
              Loyalty & Kundenbindung,
              <br />
              <span className="gradient-text">verständlich erklärt.</span>
            </h1>
            <p className="text-coffee-800/85 text-xl leading-relaxed">
              In unserem umfassenden Glossar finden Sie derzeit {GLOSSARY_SLUGS.length} fachspezifische Begriffe rund um die Themen Loyalty und nachhaltige Kundenbindung, welche wir für moderne Betriebe und Gastronomen besonders verständlich und praxisnah aufbereitet haben.
            </p>
          </div>
        </section>

        <section className="py-24 bg-cream-50">
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sorted.map((slug) => {
                const e = GLOSSARY[slug];
                return (
                  <Link
                    key={slug}
                    href={`/lexikon/${slug}`}
                    className="group p-5 rounded-2xl bg-cream-50 border border-coffee-200/70 shadow-warm hover:shadow-warm-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <h3 className="text-coffee-950 text-base font-bold mb-2 leading-tight group-hover:gradient-text transition-all">
                      {e.term}
                    </h3>
                    <p className="text-coffee-800/85 text-xs leading-relaxed line-clamp-3">{e.shortDef}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
