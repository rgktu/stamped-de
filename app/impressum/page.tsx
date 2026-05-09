import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Impressum – Stamped",
  description: "Impressum von Stamped gemäß § 5 TMG.",
};

export default function ImpressumPage() {
  return (
    <>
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
                <h2 className="text-lg font-bold text-coffee-950 mb-3">Angaben gemäß § 5 TMG</h2>
                <p>
                  Stamped GmbH<br />
                  Musterstraße 1<br />
                  80331 München<br />
                  Deutschland
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-coffee-950 mb-3">Kontakt</h2>
                <p>
                  E-Mail: hallo@stamped.de<br />
                  Web: www.stamped.de
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-coffee-950 mb-3">Handelsregister</h2>
                <p>
                  Registergericht: Amtsgericht München<br />
                  Registernummer: HRB 000000
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-coffee-950 mb-3">Umsatzsteuer-ID</h2>
                <p>
                  Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:<br />
                  DE000000000
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-coffee-950 mb-3">Geschäftsführung</h2>
                <p>Max Mustermann</p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-coffee-950 mb-3">Verantwortlich für den Inhalt gemäß § 55 Abs. 2 RStV</h2>
                <p>
                  Max Mustermann<br />
                  Musterstraße 1<br />
                  80331 München
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-coffee-950 mb-3">Haftungsausschluss</h2>
                <p>
                  Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-coffee-950 mb-3">Streitschlichtung</h2>
                <p>
                  Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr. Unsere E-Mail-Adresse finden Sie oben im Impressum. Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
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
