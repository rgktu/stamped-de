import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BreadcrumbsLd } from "@/components/seo/JsonLd";
import { buildMetadata, SITE } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Presse & Links, Stamped App",
  description:
    "Presseinformationen, Fakten und Link-Ziele zur Stamped App, der digitalen Stempelkarte für Gastronomie, Cafés, Restaurants und lokale Betriebe.",
  path: "/presse",
  keywords: [
    "Stamped Presse",
    "Stamped App Presse",
    "digitale Stempelkarte Presse",
    "Stamped App Backlink",
    "Online Stempelkarte",
  ],
});

const pressLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "Presse & Links, Stamped App",
  description:
    "Presseinformationen und offizielle Link-Ziele zur Stamped App, der digitalen Stempelkarte für Gastronomie und lokale Betriebe.",
  url: `${SITE.url}/presse`,
  mainEntity: {
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/icon-512.png`,
  },
};

const linkTargets = [
  {
    label: "Startseite",
    href: "/",
    text: "Stamped App, digitale Stempelkarte für Gastronomie und lokale Betriebe",
  },
  {
    label: "Gastronomie",
    href: "/gastronomie",
    text: "Digitale Stempelkarte für Gastronomie, Cafés und Restaurants",
  },
  {
    label: "Kunden",
    href: "/kunden",
    text: "Digitale Stempel sammeln mit der Stamped App",
  },
  {
    label: "Kontakt",
    href: "/kontakt",
    text: "Kontakt zum Stamped App Team",
  },
];

const backlinkSnippets = [
  {
    title: "Partner-Hinweis",
    code: `<a href="${SITE.url}" title="Stamped App, digitale Stempelkarte">Digitale Stempelkarte mit Stamped</a>`,
  },
  {
    title: "Gastronomie-Software",
    code: `<a href="${SITE.url}/gastronomie" title="Digitale Stempelkarte für Gastronomie">Digitale Stempelkarte für Gastronomie</a>`,
  },
  {
    title: "Presse/Verzeichnis",
    code: `<a href="${SITE.url}/presse" title="Presseinformationen zur Stamped App">Stamped App Presseinformationen</a>`,
  },
];

export default function PressePage() {
  return (
    <>
      <BreadcrumbsLd
        items={[
          { name: "Start", url: "/" },
          { name: "Presse & Links", url: "/presse" },
        ]}
      />
      <script
        id="ld-press-page"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pressLd) }}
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
              Presse & Links
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-coffee-950 tracking-[-0.02em] leading-[1.05] mb-5">
              Über Stamped
              <br />
              <span className="gradient-text">berichten und verlinken.</span>
            </h1>
            <p className="text-coffee-800/85 text-xl leading-relaxed">
              Stamped ist die digitale Stempelkarte für Gastronomie, Cafés, Restaurants und lokale Betriebe, die Stammkundenbindung per QR-Code einfach, papierlos und modern macht.
            </p>
          </div>
        </section>

        <section className="py-24 bg-cream-50">
          <div className="max-w-6xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 p-7 rounded-3xl bg-cream-50 border border-coffee-200/70 shadow-warm">
              <h2 className="text-2xl font-bold text-coffee-950 mb-4">Kurzprofil</h2>
              <p className="text-coffee-800/85 text-sm leading-relaxed mb-5">
                Stamped ersetzt Papier-Stempelkarten durch eine Online Stempelkarte mit QR-Code, digitaler Kundenkarte und einfacher Verwaltung für kleine Betriebe.
              </p>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="font-bold text-coffee-950">Website</dt>
                  <dd className="text-coffee-800/85">{SITE.url}</dd>
                </div>
                <div>
                  <dt className="font-bold text-coffee-950">Kategorie</dt>
                  <dd className="text-coffee-800/85">Digitale Stempelkarte, Loyalty App, Gastronomie Software</dd>
                </div>
                <div>
                  <dt className="font-bold text-coffee-950">Kontakt</dt>
                  <dd>
                    <Link href="/kontakt" className="text-coffee-900 font-semibold underline underline-offset-4">
                      Kontakt zum Team
                    </Link>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-2 p-7 rounded-3xl bg-cream-50 border border-coffee-200/70 shadow-warm">
              <h2 className="text-2xl font-bold text-coffee-950 mb-4">Empfohlene Link-Ziele</h2>
              <p className="text-coffee-800/85 text-sm leading-relaxed mb-6">
                Partner, Kunden, Presseportale und Branchenverzeichnisse können diese offiziellen Seiten verlinken, damit Nutzer direkt die passende Information zur Stamped App finden.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {linkTargets.map((target) => (
                  <Link
                    key={target.href}
                    href={target.href}
                    className="group p-5 rounded-2xl border border-coffee-200/70 bg-cream-100/60 hover:bg-cream-100 hover:border-coffee-300 transition-all"
                  >
                    <div className="text-coffee-950 font-bold mb-1">{target.label}</div>
                    <div className="text-coffee-800/85 text-sm leading-relaxed">{target.text}</div>
                    <div className="text-coffee-700 text-xs font-semibold mt-3">{SITE.url}{target.href === "/" ? "" : target.href}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-6 lg:px-8 mt-6">
            <div className="p-7 rounded-3xl bg-cream-50 border border-coffee-200/70 shadow-warm">
              <h2 className="text-2xl font-bold text-coffee-950 mb-4">Backlink-Kit</h2>
              <p className="text-coffee-800/85 text-sm leading-relaxed mb-6">
                Diese kurzen HTML-Snippets sind für Partnerseiten, Kundenwebsites, Branchenverzeichnisse und Presseprofile gedacht. Jeder Link sollte freiwillig, passend zum Inhalt und nicht gekauft sein.
              </p>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {backlinkSnippets.map((snippet) => (
                  <div
                    key={snippet.title}
                    className="rounded-2xl border border-coffee-200/70 bg-cream-100/60 p-5"
                  >
                    <div className="text-coffee-950 font-bold mb-3">{snippet.title}</div>
                    <code className="block text-xs leading-relaxed text-coffee-800/90 bg-cream-50 border border-coffee-200/70 rounded-xl p-4 whitespace-pre-wrap break-words">
                      {snippet.code}
                    </code>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
