import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { COMPARISONS, COMPARISON_SLUGS } from "@/lib/comparisons";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbsLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Vergleich, Stamped App vs. die Alternativen",
  description:
    "Stamped App im Vergleich zu Papier-Stempelkarte, Payback, DeutschlandCard und anderen Loyalty-Apps. Funktionen, Preise, klare Empfehlungen.",
  path: "/vergleich",
  keywords: [
    "Stamped vs",
    "Loyalty App Vergleich",
    "Stempelkarte App Vergleich",
    "beste Loyalty App",
  ],
});

export default function VergleichIndexPage() {
  return (
    <>
      <BreadcrumbsLd
        items={[
          { name: "Start", url: "/" },
          { name: "Vergleich", url: "/vergleich" },
        ]}
      />
      <Navbar />
      <main>
        <section
          className="relative pt-32 pb-20 overflow-hidden text-center"
          style={{
            background:
              "radial-gradient(ellipse 1100px 600px at 50% 30%, #FFFBF5 0%, #FBF4E8 50%, #F4E9D6 100%)",
          }}
        >
          <div className="relative max-w-3xl mx-auto px-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-cream-50/90 text-coffee-800 border border-coffee-300/60 backdrop-blur-sm shadow-warm mb-6">
              Vergleich
            </span>
            <h2 className="text-5xl md:text-6xl font-bold text-coffee-950 tracking-[-0.02em] leading-[1.05] mb-5">
              Digitale Stempelkarte:
              <br />
              <span className="gradient-text">Stamped vs. Alternativen.</span>
            </h2>
            <p className="text-coffee-800/85 text-xl leading-relaxed">
              Hier finden Sie ehrliche und transparente Vergleiche unserer digitalen Stempelkarte gegenüber den gängigen Alternativen am Markt, ergänzt durch klare Empfehlungen für Ihren Betrieb, die gänzlich ohne unnötiges Marketing-Geschwurbel auskommen.
            </p>
          </div>
        </section>

        <section className="py-24 bg-cream-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {COMPARISON_SLUGS.map((slug) => {
                const c = COMPARISONS[slug];
                return (
                  <Link
                    key={slug}
                    href={`/vergleich/${slug}`}
                    className="group p-7 rounded-3xl bg-cream-50 border border-coffee-200/70 shadow-warm hover:shadow-warm-lg hover:border-coffee-300 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="text-coffee-700 text-xs font-bold uppercase tracking-widest mb-3">
                      Stamped vs {c.competitorShort}
                    </div>
                    <h2 className="text-coffee-950 text-xl font-bold mb-2 leading-tight group-hover:gradient-text transition-all">
                      {c.title}
                    </h2>
                    <p className="text-coffee-800/85 text-sm leading-relaxed">{c.intro}</p>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-coffee-800 text-sm font-bold">
                      Detaillierten Vergleich mit {c.competitorShort} lesen
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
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
