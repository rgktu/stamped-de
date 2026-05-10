import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CITIES, CITY_SLUGS } from "@/lib/cities";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbsLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Standorte, Stamped App in deiner Stadt",
  description:
    "Stamped App ist verfügbar in München, Berlin, Hamburg, Köln, Frankfurt, Düsseldorf, Stuttgart, Leipzig, Dresden und Hannover. Finde deine Stadt.",
  path: "/standorte",
  keywords: [
    "Stamped App Standorte",
    "Loyalty App Deutschland",
    "Stempelkarte App Stadt",
  ],
});

export default function StandortePage() {
  return (
    <>
      <BreadcrumbsLd
        items={[
          { name: "Start", url: "/" },
          { name: "Standorte", url: "/standorte" },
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
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[700px] h-[400px] bg-coffee-300/30 rounded-full blur-[120px]" />
          </div>
          <div className="relative max-w-3xl mx-auto px-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-cream-50/90 text-coffee-800 border border-coffee-300/60 backdrop-blur-sm shadow-warm mb-6">
              Standorte
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-coffee-950 tracking-[-0.02em] leading-[1.05] mb-5">
              Die Stamped App,
              <br />
              <span className="gradient-text">digitale Stempelkarte in 10 Städten.</span>
            </h1>
            <p className="text-coffee-800/85 text-xl leading-relaxed">
              Ganz gleich, in welcher unserer derzeit 10 unterstützten Städte sich dein lokaler Betrieb befindet, die Stamped App als führende digitale Stempelkarte passt sich perfekt an die regionalen Gegebenheiten deines Standorts an und fördert die Bindung deiner Kunden vor Ort.
            </p>
          </div>
        </section>

        <section className="py-24 bg-cream-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CITY_SLUGS.map((slug) => {
                const c = CITIES[slug];
                return (
                  <Link
                    key={slug}
                    href={`/standorte/${slug}`}
                    className="group p-6 rounded-3xl bg-cream-50 border border-coffee-200/70 shadow-warm hover:shadow-warm-lg hover:border-coffee-300 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="text-coffee-700 text-xs font-bold uppercase tracking-widest mb-3">
                      {c.region}
                    </div>
                    <h3 className="text-coffee-950 text-2xl font-bold mb-2 leading-tight group-hover:gradient-text transition-all">
                      {c.name}
                    </h3>
                    <p className="text-coffee-700/85 text-sm mb-4">{c.popHint}</p>
                    <span className="inline-flex items-center gap-1.5 text-coffee-800 text-sm font-bold group-hover:translate-x-1 transition-transform">
                      Digitale Stempelkarte in {c.shortName ?? c.name} nutzen
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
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
