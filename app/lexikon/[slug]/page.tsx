import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GLOSSARY, GLOSSARY_SLUGS } from "@/lib/glossary";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbsLd } from "@/components/seo/JsonLd";
import { DefinedTermLd } from "@/components/seo/JsonLdLocal";

type Params = { slug: string };

export function generateStaticParams() {
  return GLOSSARY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = GLOSSARY[slug];
  if (!entry) return {};
  return buildMetadata({
    title: `${entry.term}, einfach erklärt im Stamped Lexikon`,
    description: entry.shortDef,
    path: `/lexikon/${slug}`,
    keywords: entry.keywords,
  });
}

export default async function LexikonEntryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const entry = GLOSSARY[slug];
  if (!entry) notFound();

  const relatedEntries = entry.related
    .map((s) => GLOSSARY[s])
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  return (
    <>
      <BreadcrumbsLd
        items={[
          { name: "Start", url: "/" },
          { name: "Lexikon", url: "/lexikon" },
          { name: entry.term, url: `/lexikon/${slug}` },
        ]}
      />
      <DefinedTermLd
        term={entry.term}
        description={entry.shortDef}
        url={`/lexikon/${slug}`}
      />
      <Navbar />
      <main>
        <article className="bg-cream-50">
          <header
            className="relative pt-32 pb-12 overflow-hidden"
            style={{
              background:
                "radial-gradient(ellipse 1100px 600px at 50% 30%, #FFFBF5 0%, #FBF4E8 50%, #F4E9D6 100%)",
            }}
          >
            <div className="relative max-w-3xl mx-auto px-6">
              <nav aria-label="Breadcrumb" className="mb-8">
                <ol className="flex items-center gap-2 text-xs text-coffee-700/85">
                  <li>
                    <Link href="/" className="hover:text-coffee-950 font-medium">Stamped Lexikon-Startseite</Link>
                  </li>
                  <li aria-hidden>/</li>
                  <li>
                    <Link href="/lexikon" className="hover:text-coffee-950 font-medium">Lexikon</Link>
                  </li>
                  <li aria-hidden>/</li>
                  <li className="text-coffee-950 font-semibold truncate" aria-current="page">{entry.term}</li>
                </ol>
              </nav>
              <span className="inline-block px-3 py-1 rounded-full bg-coffee-100 text-coffee-800 text-[10px] font-bold uppercase tracking-widest mb-5">
                Lexikon
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] font-bold text-coffee-950 leading-[1.1] tracking-[-0.02em] mb-5">
                {entry.term}
              </h1>
              <p className="text-coffee-800/85 text-lg leading-relaxed">{entry.shortDef}</p>
            </div>
          </header>

          <div className="py-16">
            <div className="max-w-3xl mx-auto px-6 space-y-10">
              {entry.longDef.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl md:text-3xl font-bold text-coffee-950 mb-4 leading-tight tracking-tight">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p, i) => (
                    <p key={i} className="text-coffee-800/90 text-base leading-relaxed mb-4 last:mb-0">
                      {p}
                    </p>
                  ))}
                </section>
              ))}

              <div className="my-12 p-7 rounded-3xl bg-cream-100 border border-coffee-200/70 shadow-warm flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className="flex-1">
                  <h3 className="text-coffee-950 text-lg font-bold mb-1">{entry.term} mit Stamped erleben</h3>
                  <p className="text-coffee-800/85 text-sm">5 Tage kostenlos testen, ohne Kreditkarte.</p>
                </div>
                <Link
                  href="/stamped-app"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-coffee-900 hover:bg-coffee-950 text-cream-50 font-semibold rounded-xl btn-glow-primary hover:-translate-y-0.5 whitespace-nowrap"
                >
                  {entry.term} testen
                </Link>
              </div>
            </div>
          </div>
        </article>

        {relatedEntries.length > 0 && (
          <section className="py-20 bg-cream-100">
            <div className="max-w-5xl mx-auto px-6">
              <h2 className="text-2xl font-bold text-coffee-950 mb-6 tracking-tight">Verwandte Begriffe</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {relatedEntries.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/lexikon/${r.slug}`}
                    className="group p-5 rounded-2xl bg-cream-50 border border-coffee-200/70 shadow-warm hover:shadow-warm-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <h3 className="text-coffee-950 font-bold text-base mb-1 leading-tight group-hover:gradient-text transition-all">
                      {r.term}
                    </h3>
                    <p className="text-coffee-800/85 text-xs leading-relaxed">{r.shortDef}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
