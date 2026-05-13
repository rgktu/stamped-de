import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StoreButtons from "@/components/sections/StoreButtons";
import { CITIES, CITY_SLUGS, type City } from "@/lib/cities";
import { buildMetadata, SITE } from "@/lib/seo";
import { BreadcrumbsLd } from "@/components/seo/JsonLd";
import { LocalBusinessLd } from "@/components/seo/JsonLdLocal";

type Params = { city: string };

export function generateStaticParams() {
  return CITY_SLUGS.map((city) => ({ city }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { city } = await params;
  const data = CITIES[city];
  if (!data) return {};
  const name = data.shortName ?? data.name;
  return buildMetadata({
    title: `Stamped App in ${name}, digitale Stempelkarte für ${name}`,
    description: `Stamped App für Cafés, Restaurants, Bäckereien und kleine Betriebe in ${name}. Digitale Stempelkarte per QR-Code, Stammkunden gewinnen, ohne Hardware. Jetzt 5 Tage kostenlos testen.`,
    path: `/standorte/${city}`,
    keywords: [
      `Stamped App ${name}`,
      `Loyalty App ${name}`,
      `digitale Stempelkarte ${name}`,
      `Stempelkarte ${name}`,
      `Café Loyalty ${name}`,
      `Restaurant Treueprogramm ${name}`,
      `Bäckerei App ${name}`,
      `Kundenkarte App ${name}`,
    ],
  });
}

export default async function CityPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { city } = await params;
  const data = CITIES[city];
  if (!data) notFound();
  const name = data.shortName ?? data.name;

  return (
    <>
      <BreadcrumbsLd
        items={[
          { name: "Start", url: "/" },
          { name: "Standorte", url: "/standorte" },
          { name: data.name, url: `/standorte/${city}` },
        ]}
      />
      <LocalBusinessLd
        city={data.name}
        region={data.region}
        url={`${SITE.url}/standorte/${city}`}
        description={`Stamped App in ${data.name}: Digitale Stempelkarte für Gastronomie und kleine Betriebe.`}
      />
      <Navbar />
      <main>
        {/* Hero */}
        <section
          className="relative pt-32 pb-20 overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse 1100px 600px at 50% 30%, #FFFBF5 0%, #FBF4E8 50%, #F4E9D6 100%)",
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[700px] h-[400px] bg-coffee-300/30 rounded-full blur-[120px]" />
          </div>
          <div className="relative max-w-5xl mx-auto px-6">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex items-center gap-2 text-xs text-coffee-700/85">
                <li>
                  <Link href="/" className="hover:text-coffee-950 font-medium">Stamped Standort-Startseite</Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/standorte" className="hover:text-coffee-950 font-medium">Standorte</Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-coffee-950 font-semibold" aria-current="page">{data.name}</li>
              </ol>
            </nav>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-cream-50/90 text-coffee-800 border border-coffee-300/60 backdrop-blur-sm shadow-warm mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-coffee-600 animate-pulse" />
              Stamped App in {name}
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-[4.4rem] font-bold text-coffee-950 leading-[1.05] tracking-[-0.02em] mb-6">
              Digitale Stempelkarte
              <br />
              <span className="gradient-text">für {name}.</span>
            </h1>
            <p className="text-coffee-800/85 text-lg md:text-xl leading-relaxed max-w-2xl">
              {data.intro}
            </p>
          </div>
        </section>

        {/* Local proof / scenes */}
        <section className="py-20 bg-cream-100">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-coffee-950 tracking-[-0.02em] mb-3">
              {name} kennt Stammkundschaft.
            </h2>
            <p className="text-coffee-800/85 text-base mb-10 max-w-2xl">
              Mit {data.popHint} ist {name} ein perfekter Standort für digitale Loyalty-Programme. Wir denken Stamped für die Realität von {data.district}, nicht für ein generisches Café.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {data.scenes.map((scene, i) => (
                <li
                  key={i}
                  className="p-6 rounded-2xl bg-cream-50 border border-coffee-200/70 shadow-warm"
                >
                  <div className="text-coffee-700 text-xs font-bold uppercase tracking-widest mb-3">
                    Szene {String(i + 1).padStart(2, "0")}
                  </div>
                  <p className="text-coffee-900 text-base leading-relaxed">{scene}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Use cases */}
        <section className="py-20 bg-cream-50">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-coffee-950 tracking-[-0.02em] mb-3">
              Stamped App für Gastronomie in {name}.
            </h2>
            <p className="text-coffee-800/85 text-base mb-10 max-w-2xl">
              Eine App für Cafés, Restaurants, Bäckereien, Bars, Imbisse, Foodtrucks und Eisdielen. Wähle die Lösung, die zu deinem Gastro-Betrieb in {name} passt.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {[
                { slug: "cafes", label: "Cafés" },
                { slug: "restaurants", label: "Restaurants" },
                { slug: "baeckereien", label: "Bäckereien" },
                { slug: "bars", label: "Bars" },
                { slug: "imbisse", label: "Imbisse" },
                { slug: "foodtrucks", label: "Foodtrucks" },
                { slug: "eisdielen", label: "Eisdielen" },
              ].map((v) => (
                <Link
                  key={v.slug}
                  href={`/loesungen/${v.slug}`}
                  className="px-4 py-3 rounded-xl bg-cream-100 border border-coffee-200/70 text-coffee-900 text-sm font-semibold text-center hover:bg-coffee-100 hover:border-coffee-300 transition-all duration-200"
                >
                  {v.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Other cities */}
        <section className="py-20 bg-cream-100">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-coffee-950 mb-8 tracking-tight">
              Stamped App in weiteren Städten
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {CITY_SLUGS.filter((s) => s !== city).map((s) => (
                <Link
                  key={s}
                  href={`/standorte/${s}`}
                  className="px-4 py-3 rounded-xl bg-cream-50 border border-coffee-200/70 text-coffee-900 text-sm font-semibold text-center hover:bg-coffee-100 hover:border-coffee-300 transition-all duration-200"
                >
                  {CITIES[s].shortName ?? CITIES[s].name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <StoreButtons
          title={`Stamped App in ${name} installieren.`}
          subtitle={`In wenigen Minuten startklar, im App Store und bei Google Play, ideal für deinen Betrieb in ${name}.`}
        />
      </main>
      <Footer />
    </>
  );
}

export const dynamic = "force-static";
export const _typeUsed: City | undefined = undefined;
