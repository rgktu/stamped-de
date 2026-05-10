import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BreadcrumbsLd, WebPageLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";

const description =
  "Cookie-Policy von Stamped. Erfahren Sie, welche Cookies die Website verwendet, welche Kategorien es gibt und wie Sie Cookies verwalten können.";

export const metadata: Metadata = buildMetadata({
  title: "Cookie-Policy, Stamped App",
  description,
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <>
      <BreadcrumbsLd
        items={[
          { name: "Start", url: "/" },
          { name: "Cookie-Policy", url: "/cookie-policy" },
        ]}
      />
      <WebPageLd name="Cookie-Policy, Stamped App" description={description} url="/cookie-policy" />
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
            <h1 className="text-4xl md:text-5xl font-bold text-coffee-950 tracking-tight mb-4">
              Cookie-Policy
            </h1>
            <p className="text-coffee-800/80 text-sm">Zuletzt aktualisiert: Mai 2026</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 bg-cream-50">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <div className="space-y-10 text-coffee-800 text-sm leading-relaxed">
              <div>
                <h2 className="text-xl font-bold text-coffee-950 mb-3">1. Was sind Cookies?</h2>
                <p>
                  Cookies sind kleine Textdateien, die auf Ihrem Endgerät (Computer, Tablet oder Smartphone) gespeichert werden, wenn Sie unsere Website besuchen. Sie richten keinen Schaden an und enthalten keine Viren. Cookies dienen dazu, unser Angebot nutzerfreundlicher, effektiver und sicherer zu machen.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-coffee-950 mb-3">2. Einwilligung zu Cookies</h2>
                <p>
                  Bevor wir Cookies setzen, die nicht unbedingt erforderlich sind, holen wir Ihre ausdrückliche Einwilligung ein. Sie können Ihre Einwilligung jederzeit widerrufen. Bei Ihrem ersten Besuch unserer Website erscheint ein Cookie-Banner, in dem Sie Ihre Präferenzen festlegen können. Sie können Cookies auch in Ihren Browsereinstellungen verwalten.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-coffee-950 mb-3">3. Arten von Cookies</h2>
                <p>
                  Wir unterscheiden zwischen verschiedenen Arten von Cookies:<br />
                  - <strong>Erforderliche Cookies:</strong> Diese sind notwendig für den Betrieb der Website und können nicht deaktiviert werden.<br />
                  - <strong>Analyse-Cookies:</strong> Diese helfen uns, die Nutzung der Website zu verstehen und zu verbessern.<br />
                  - <strong>Marketing-Cookies:</strong> Diese werden verwendet, um Ihnen relevante Werbung anzuzeigen.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-coffee-950 mb-3">4. Liste der verwendeten Cookies</h2>
                <p>
                  Nachfolgend finden Sie eine detaillierte Liste aller Cookies, die auf unserer Website verwendet werden:
                </p>
                <div className="overflow-x-auto mt-4">
                  <table className="min-w-full table-auto border-collapse border border-coffee-200">
                    <thead>
                      <tr className="bg-coffee-100">
                        <th className="border border-coffee-200 px-4 py-2 text-left">Name</th>
                        <th className="border border-coffee-200 px-4 py-2 text-left">Anbieter</th>
                        <th className="border border-coffee-200 px-4 py-2 text-left">Domain</th>
                        <th className="border border-coffee-200 px-4 py-2 text-left">Zweck</th>
                        <th className="border border-coffee-200 px-4 py-2 text-left">Kategorie</th>
                        <th className="border border-coffee-200 px-4 py-2 text-left">First/Third Party</th>
                        <th className="border border-coffee-200 px-4 py-2 text-left">Dauer</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-coffee-200 px-4 py-2">_ga</td>
                        <td className="border border-coffee-200 px-4 py-2">Google Analytics</td>
                        <td className="border border-coffee-200 px-4 py-2">stampedapp.de</td>
                        <td className="border border-coffee-200 px-4 py-2">Registriert eine eindeutige ID, die verwendet wird, um statistische Daten darüber zu generieren, wie der Besucher die Website nutzt.</td>
                        <td className="border border-coffee-200 px-4 py-2">Analyse</td>
                        <td className="border border-coffee-200 px-4 py-2">Third Party</td>
                        <td className="border border-coffee-200 px-4 py-2">2 Jahre</td>
                      </tr>
                      <tr>
                        <td className="border border-coffee-200 px-4 py-2">_gid</td>
                        <td className="border border-coffee-200 px-4 py-2">Google Analytics</td>
                        <td className="border border-coffee-200 px-4 py-2">stampedapp.de</td>
                        <td className="border border-coffee-200 px-4 py-2">Registriert eine eindeutige ID, die verwendet wird, um statistische Daten darüber zu generieren, wie der Besucher die Website nutzt.</td>
                        <td className="border border-coffee-200 px-4 py-2">Analyse</td>
                        <td className="border border-coffee-200 px-4 py-2">Third Party</td>
                        <td className="border border-coffee-200 px-4 py-2">24 Stunden</td>
                      </tr>
                      <tr>
                        <td className="border border-coffee-200 px-4 py-2">_fbp</td>
                        <td className="border border-coffee-200 px-4 py-2">Facebook</td>
                        <td className="border border-coffee-200 px-4 py-2">stampedapp.de</td>
                        <td className="border border-coffee-200 px-4 py-2">Wird von Facebook verwendet, um eine Reihe von Werbeprodukten zu liefern, wie z.B. Echtzeitgebote von Drittanbietern.</td>
                        <td className="border border-coffee-200 px-4 py-2">Marketing</td>
                        <td className="border border-coffee-200 px-4 py-2">Third Party</td>
                        <td className="border border-coffee-200 px-4 py-2">3 Monate</td>
                      </tr>
                      <tr>
                        <td className="border border-coffee-200 px-4 py-2">session_id</td>
                        <td className="border border-coffee-200 px-4 py-2">Stamped</td>
                        <td className="border border-coffee-200 px-4 py-2">stampedapp.de</td>
                        <td className="border border-coffee-200 px-4 py-2">Speichert die Session-ID für die Benutzersitzung.</td>
                        <td className="border border-coffee-200 px-4 py-2">Erforderlich</td>
                        <td className="border border-coffee-200 px-4 py-2">First Party</td>
                        <td className="border border-coffee-200 px-4 py-2">Session</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-bold text-coffee-950 mb-3">5. Verwaltung von Cookies</h2>
                <p>
                  Sie können Cookies in Ihren Browsereinstellungen verwalten. Die meisten Browser erlauben es Ihnen, Cookies zu akzeptieren oder abzulehnen. Sie können auch Cookies löschen, die bereits auf Ihrem Gerät gespeichert sind. Bitte beachten Sie, dass die Deaktivierung von Cookies die Funktionalität unserer Website einschränken kann.<br />
                  <br />
                  Für detaillierte Anleitungen zu Ihrem Browser:<br />
                  - Chrome: <a href="https://support.google.com/chrome/answer/95647" className="text-coffee-700 underline" target="_blank" rel="noopener noreferrer">support.google.com</a><br />
                  - Firefox: <a href="https://support.mozilla.org/de/kb/cookies-erlauben-und-ablehnen" className="text-coffee-700 underline" target="_blank" rel="noopener noreferrer">support.mozilla.org</a><br />
                  - Safari: <a href="https://support.apple.com/de-de/guide/safari/sfri11471/mac" className="text-coffee-700 underline" target="_blank" rel="noopener noreferrer">support.apple.com</a>
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-coffee-950 mb-3">6. Kontakt</h2>
                <p>
                  Wenn Sie Fragen zu unserer Cookie-Policy haben, können Sie sich an uns wenden:<br />
                  Göktu Sen<br />
                  Lilo-Günzler-Straße 1<br />
                  60529 Frankfurt am Main<br />
                  Deutschland<br />
                  E-Mail: rechtliches@stampedapp.de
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
