import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { VERTICALS } from "@/lib/verticals";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbsLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Lösungen, Stamped App für jede Branche",
  description:
    "Stamped App passt zu deinem Geschäft: Cafés, Restaurants, Bäckereien, Friseure, Beauty Salons, Fitnessstudios, Kleinunternehmen. Finde deine Branchenlösung.",
  path: "/loesungen",
  keywords: [
    "Stamped App Lösungen",
    "Loyalty App Branchen",
    "digitale Stempelkarte Branchen",
    "Stempelkarte Café Restaurant Friseur",
  ],
});

export default function LoesungenPage() {
  const verticals = Object.values(VERTICALS);
  return (
    <>
      <BreadcrumbsLd
        items={[
          { name: "Start", url: "/" },
          { name: "Lösungen", url: "/loesungen" },
        ]}
      />
      <Navbar />
      <main>
        {/* Hero */}
        <section
          className="relative pt-32 pb-20 overflow-hidden text-center"
          style={{
            background:
              "radial-gradient(ellipse 1100px 600px at 50% 30%, #FFFBF5 0%, #FBF4E8 50%, #F4E9D6 100%)",
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[700px] h-[400px] bg-coffee-300/30 rounded-full blur-[120px]" />
          </div>
          <div className="relative max-w-3xl mx-auto px-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-cream-50/90 text-coffee-800 border border-coffee-300/60 backdrop-blur-sm shadow-warm mb-6">
              Lösungen
            </span>
            <h2 className="text-5xl md:text-6xl font-bold text-coffee-950 tracking-[-0.02em] leading-[1.05] mb-5">
              Eine App.
              <span className="sr-only"> Digitale Stempelkarte für </span>
              <span className="gradient-text">Jede Branche.</span>
            </h2>
            <p className="text-coffee-800/85 text-xl leading-relaxed">
              Die Stamped App bietet als vielseitige digitale Stempelkarte maßgeschneiderte Lösungen für jede Branche und passt sich dabei nahtlos an die spezifischen Anforderungen deines individuellen Geschäfts an, vollkommen ungeachtet dessen, ob du ein gemütliches Café, ein gehobenes Restaurant oder ein modernes Fitnessstudio führst.
            </p>
          </div>
        </section>

        {/* Grid */}
        <section className="py-24 bg-cream-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {verticals.map((v) => (
                <Link
                  key={v.slug}
                  href={`/loesungen/${v.slug}`}
                  className="group p-7 rounded-3xl bg-cream-50 border border-coffee-200/70 shadow-warm hover:shadow-warm-lg hover:border-coffee-300 hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-coffee-100 text-coffee-800 text-[10px] font-bold uppercase tracking-widest mb-4">
                    {v.useCaseLabel}
                  </span>
                  <h2 className="text-coffee-950 text-xl font-bold mb-2 leading-tight group-hover:gradient-text transition-all">
                    {v.eyebrow}
                  </h2>
                  <p className="text-coffee-800/85 text-sm leading-relaxed mb-5">{v.subhead}</p>
                  <span className="inline-flex items-center gap-1.5 text-coffee-800 text-sm font-bold group-hover:translate-x-1 transition-transform">
                    Branchenlösung für {v.useCaseLabel} ansehen
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
