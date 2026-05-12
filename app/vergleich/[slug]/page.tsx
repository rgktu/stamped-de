import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StoreButtons from "@/components/sections/StoreButtons";
import { COMPARISONS, COMPARISON_SLUGS } from "@/lib/comparisons";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbsLd, FaqLd } from "@/components/seo/JsonLd";

type Params = { slug: string };

export function generateStaticParams() {
  return COMPARISON_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = COMPARISONS[slug];
  if (!c) return {};
  return buildMetadata({
    title: c.title,
    description: c.metaDescription,
    path: `/vergleich/${slug}`,
    keywords: c.keywords,
  });
}

export default async function VergleichPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const c = COMPARISONS[slug];
  if (!c) notFound();

  return (
    <>
      <BreadcrumbsLd
        items={[
          { name: "Start", url: "/" },
          { name: "Vergleich", url: "/vergleich" },
          { name: `Stamped vs ${c.competitorShort}`, url: `/vergleich/${slug}` },
        ]}
      />
      <FaqLd faqs={c.faqs} />
      <Navbar />
      <main>
        {/* Hero */}
        <section
          className="relative pt-32 pb-16 overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse 1100px 600px at 50% 30%, #FFFBF5 0%, #FBF4E8 50%, #F4E9D6 100%)",
          }}
        >
          <div className="relative max-w-4xl mx-auto px-6">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex items-center gap-2 text-xs text-coffee-700/85">
                <li>
                  <Link href="/" className="hover:text-coffee-950 font-medium">Stamped Vergleich-Startseite</Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/vergleich" className="hover:text-coffee-950 font-medium">Vergleich</Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-coffee-950 font-semibold truncate" aria-current="page">
                  Stamped vs {c.competitorShort}
                </li>
              </ol>
            </nav>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-cream-50/90 text-coffee-800 border border-coffee-300/60 backdrop-blur-sm shadow-warm mb-6">
              Vergleich
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] font-bold text-coffee-950 leading-[1.05] tracking-[-0.02em] mb-5">
              {c.title}
            </h1>
            <p className="text-coffee-800/85 text-lg leading-relaxed">{c.intro}</p>
          </div>
        </section>

        {/* Comparison table */}
        <section className="py-20 bg-cream-50">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-coffee-950 mb-8 tracking-tight">
              Funktionen im direkten Vergleich
            </h2>
            <div className="overflow-x-auto rounded-3xl border border-coffee-200/70 shadow-warm bg-cream-50">
              <table className="w-full text-left text-sm">
                <thead className="bg-cream-100">
                  <tr>
                    <th className="p-4 text-coffee-700 text-xs font-bold uppercase tracking-widest">Funktion</th>
                    <th className="p-4 text-coffee-950 text-xs font-bold uppercase tracking-widest">Stamped App</th>
                    <th className="p-4 text-coffee-700 text-xs font-bold uppercase tracking-widest">{c.competitorName}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.rows.map((r, i) => (
                    <tr key={r.feature} className={i % 2 === 0 ? "bg-cream-50" : "bg-cream-100/50"}>
                      <td className="p-4 text-coffee-900 font-semibold align-top">{r.feature}</td>
                      <td className="p-4 text-coffee-950 align-top">{r.stamped}</td>
                      <td className="p-4 text-coffee-800/85 align-top">{r.competitor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Why Stamped */}
        <section className="py-20 bg-cream-100">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-coffee-950 mb-6 tracking-tight">
              Warum Stamped gewinnt
            </h2>
            <ul className="space-y-3">
              {c.whyStamped.map((point, i) => (
                <li key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-cream-50 border border-coffee-200/70">
                  <div className="flex-shrink-0 w-7 h-7 rounded-full bg-coffee-700 text-cream-50 flex items-center justify-center font-bold text-xs mt-0.5">
                    {i + 1}
                  </div>
                  <p className="text-coffee-900 text-base leading-relaxed pt-0.5">{point}</p>
                </li>
              ))}
            </ul>

            <div className="mt-12 p-6 rounded-3xl bg-cream-50 border border-coffee-200/70 shadow-warm">
              <h3 className="text-coffee-950 text-lg font-bold mb-2">Wann {c.competitorShort} trotzdem passt</h3>
              <p className="text-coffee-800/85 text-base leading-relaxed">{c.whenCompetitor}</p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-20 bg-cream-50">
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-coffee-950 mb-8 tracking-tight">
              Häufige Fragen
            </h2>
            <div className="space-y-3">
              {c.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group bg-cream-50 border border-coffee-200/70 rounded-2xl shadow-warm overflow-hidden"
                >
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 p-5">
                    <span className="text-coffee-950 text-base font-semibold">{faq.question}</span>
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-coffee-100 border border-coffee-300/60 flex items-center justify-center text-coffee-800 group-open:rotate-45 transition-transform duration-300">
                      <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                        <path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    </span>
                  </summary>
                  <p className="px-5 pb-5 text-coffee-800/90 text-sm leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Cross-links */}
        <section className="py-20 bg-cream-100">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-coffee-950 mb-6 tracking-tight">
              Weitere Vergleiche
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {COMPARISON_SLUGS.filter((s) => s !== slug).map((s) => (
                <Link
                  key={s}
                  href={`/vergleich/${s}`}
                  className="px-5 py-4 rounded-2xl bg-cream-50 border border-coffee-200/70 text-coffee-900 font-semibold hover:bg-coffee-100 hover:border-coffee-300 transition-all duration-200"
                >
                  {COMPARISONS[s].title}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <StoreButtons
          title="Probiere Stamped jetzt aus."
          subtitle="5 Tage kostenlos testen, ohne Kreditkarte. Im App Store und bei Google Play."
        />
      </main>
      <Footer />
    </>
  );
}
