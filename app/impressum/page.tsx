import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BreadcrumbsLd, WebPageLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";

const description = "Impressum von Stamped gemäß § 5 TMG mit Kontaktangaben, Anbieterkennzeichnung und rechtlichen Informationen zur Stamped App.";

export const metadata: Metadata = buildMetadata({
  title: "Impressum, Stamped App",
  description,
  path: "/impressum",
});

export default function ImpressumPage() {
  return (
    <>
      <BreadcrumbsLd
        items={[
          { name: "Start", url: "/" },
          { name: "Impressum", url: "/impressum" },
        ]}
      />
      <WebPageLd name="Impressum, Stamped App" description={description} url="/impressum" />
      <Navbar />
      <main>
        {/* Hero */}
        <section
          className="pt-32 pb-16"
          style={{
            background:
              "radial-gradient(ellipse 900px 500px at 50% 30%, #FFFBF5 0%, #FBF4E8 50%, #F4E9D6 100%)",
          }}
        >
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              Rechtliches
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-coffee-950 tracking-tight">
              Impressum
            </h1>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 bg-cream-50">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <div className="space-y-8 text-coffee-800 text-sm leading-relaxed">
              <div>
                <h2 className="text-lg font-bold text-coffee-950 mb-3">
                  Angaben gemäß § 5 TMG
                </h2>
                <p>
                  Göktu Sen<br />
                  Lilo-Günzler-Straße 1<br />
                  60529 Frankfurt am Main<br />
                  Deutschland
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-coffee-950 mb-3">
                  Kontakt
                </h2>
                <p>
                  E-Mail: info@stampedapp.de<br />
                  Web: www.stampedapp.de
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-coffee-950 mb-3">
                  Verantwortlich für den Inhalt gemäß § 18 Abs. 2 MStV
                </h2>
                <p>
                  Göktu Sen<br />
                  Lilo-Günzler-Straße 1<br />
                  60529 Frankfurt am Main<br />
                  Deutschland
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-coffee-950 mb-3">
                  Haftungsausschluss
                </h2>
                <p>
                  Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt.
                  Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte
                  übernehmen wir jedoch keine Gewähr.
                  <br />
                  <br />
                  Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene
                  Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
                  verantwortlich. Nach §§ 8 bis 10 TMG sind wir jedoch nicht
                  verpflichtet, übermittelte oder gespeicherte fremde
                  Informationen zu überwachen oder aktiv nach rechtswidrigen
                  Tätigkeiten zu suchen.
                  <br />
                  <br />
                  Sobald uns konkrete Rechtsverletzungen bekannt werden, entfernen
                  wir entsprechende Inhalte umgehend.
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-coffee-950 mb-3">
                  Haftung für Links
                </h2>
                <p>
                  Unsere Website kann Links zu externen Websites Dritter enthalten.
                  Auf deren Inhalte haben wir keinen Einfluss. Deshalb übernehmen
                  wir für diese fremden Inhalte keine Gewähr. Für die Inhalte der
                  verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber
                  verantwortlich.
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-coffee-950 mb-3">
                  Urheberrecht
                </h2>
                <p>
                  Die durch den Seitenbetreiber erstellten Inhalte und Werke auf
                  dieser Website unterliegen dem deutschen Urheberrecht. Jegliche
                  Vervielfältigung, Bearbeitung oder Verbreitung außerhalb der
                  Grenzen des Urheberrechts bedarf der schriftlichen Zustimmung des
                  jeweiligen Autors bzw. Erstellers.
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-coffee-950 mb-3">
                  Streitbeilegung
                </h2>
                <p>
                  Die Europäische Kommission stellt eine Plattform zur
                  Online-Streitbeilegung (OS) bereit:
                  <br />
                  https://ec.europa.eu/consumers/odr/
                  <br />
                  <br />
                  Wir sind nicht verpflichtet und nicht bereit, an
                  Streitbeilegungsverfahren vor einer
                  Verbraucherschlichtungsstelle teilzunehmen.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
