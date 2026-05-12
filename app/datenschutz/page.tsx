import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BreadcrumbsLd, WebPageLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";

const description =
  "Datenschutzerklärung der Stamped App mit Informationen zur DSGVO-konformen Verarbeitung Ihrer Daten, zu Cookies, Kontaktaufnahme und Ihren Rechten.";

export const metadata: Metadata = buildMetadata({
  title: "Datenschutz & DSGVO, Stamped App",
  description,
  path: "/datenschutz",
});

export default function DatenschutzPage() {
  return (
    <>
      <BreadcrumbsLd
        items={[
          { name: "Start", url: "/" },
          { name: "Datenschutz", url: "/datenschutz" },
        ]}
      />
      <WebPageLd name="Datenschutz & DSGVO, Stamped App" description={description} url="/datenschutz" />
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
              Datenschutzerklärung
            </h1>
            <p className="text-coffee-800/80 text-sm">Zuletzt aktualisiert: Mai 2026</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 bg-cream-50">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <div className="space-y-10 text-coffee-800 text-sm leading-relaxed">
              <div>
                <h2 className="text-xl font-bold text-coffee-950 mb-3">1. Verantwortlicher</h2>
                <p>
                  Verantwortlicher für die Verarbeitung personenbezogener Daten im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:<br />
                  Göktu Sen<br />
                  Lilo-Günzler-Straße 1<br />
                  60529 Frankfurt am Main<br />
                  Deutschland<br />
                  E-Mail: rechtliches@stampedapp.de
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-coffee-950 mb-3">2. Datenschutzbeauftragter</h2>
                <p>
                  Da unser Unternehmen nicht verpflichtet ist, einen Datenschutzbeauftragten zu benennen, können Sie sich bei Fragen zum Datenschutz direkt an den Verantwortlichen wenden.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-coffee-950 mb-3">3. Allgemeines zur Datenverarbeitung</h2>
                <p>
                  Diese Datenschutzerklärung gilt für die Website stampedapp.de. Die Website informiert Nutzer über unsere App und motiviert zur Installation. Wir verarbeiten personenbezogene Daten nur im Einklang mit den gesetzlichen Bestimmungen, insbesondere der <a href="https://www.dsgvo-gesetz.de/" target="_blank" rel="noopener noreferrer" className="text-coffee-700 underline">Datenschutz-Grundverordnung (DSGVO)</a>. Personenbezogene Daten sind alle Informationen, die sich auf eine identifizierte oder identifizierbare natürliche Person beziehen.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-coffee-950 mb-3">4. Erhebung und Speicherung personenbezogener Daten</h2>
                <p>
                  Beim Besuch unserer Website werden durch den Webbrowser automatisch Informationen an den Server unserer Website gesendet. Diese Informationen werden temporär in einem sogenannten Logfile gespeichert. Folgende Informationen werden dabei ohne Ihr Zutun erfasst und bis zur automatisierten Löschung gespeichert:<br />
                  - IP-Adresse des anfragenden Rechners<br />
                  - Datum und Uhrzeit des Zugriffs<br />
                  - Name und URL der abgerufenen Datei<br />
                  - Website, von der aus der Zugriff erfolgt (Referrer-URL)<br />
                  - Verwendeter Browser und ggf. das Betriebssystem Ihres Rechners<br />
                  - Name Ihres Access-Providers<br />
                  <br />
                  Die Daten werden ausschließlich zu dem Zweck erhoben, die Nutzung der Website zu ermöglichen und die Sicherheit und Stabilität des Systems zu gewährleisten. Die Daten werden nach 7 Tagen automatisch gelöscht.<br />
                  <br />
                  Bei der Nutzung unseres Kontaktformulars oder der Kontaktaufnahme per E-Mail werden die von Ihnen mitgeteilten Daten (z.B. Name, E-Mail-Adresse, Betreff und Nachricht) verarbeitet, um Ihre Anfrage zu bearbeiten. Bei einer Testkunden-Anfrage verarbeiten wir zusätzlich die Auswahl, ob Sie als Geschäft oder als Kunde testen möchten, sowie bei Geschäftsanfragen den ausgewählten Geschäftsnamen und die dazugehörige Adresse. Diese Daten werden nur für den Zweck der Kommunikation, Bearbeitung Ihrer Anfrage und Vorbereitung eines möglichen Testzugangs verwendet und nach Erledigung der Anfrage gelöscht, es sei denn, gesetzliche Aufbewahrungspflichten bestehen.<br />
                  <br />
                  Für den Versand von Formularnachrichten und automatischen Bestätigungs-E-Mails nutzen wir einen E-Mail-Dienstleister. Dabei werden die für den Versand erforderlichen Angaben wie Empfängeradresse, Absenderadresse, Betreff und Nachrichteninhalt verarbeitet. Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO zur Bearbeitung Ihrer Anfrage beziehungsweise Art. 6 Abs. 1 lit. f DSGVO aufgrund unseres berechtigten Interesses an einer zuverlässigen Kommunikation.<br />
                  <br />
                  Die Geschäftssuche in der Testkunden-Anfrage kann externe Ortsdaten verwenden, um Geschäftsnamen und Adressen vorzuschlagen. Dabei wird die eingegebene Suchanfrage verarbeitet, um passende Orte anzuzeigen. Wählen Sie einen Treffer aus, wird die Adresse zusammen mit Ihrer Anfrage an uns übermittelt.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-coffee-950 mb-3">5. Weitergabe von Daten</h2>
                <p>
                  Eine Weitergabe Ihrer personenbezogenen Daten an Dritte erfolgt nur, wenn dies zur Erfüllung unserer vertraglichen Pflichten erforderlich ist oder Sie ausdrücklich eingewilligt haben. Eine Übermittlung an Drittstaaten außerhalb der EU findet nicht statt. Alle Daten werden ausschließlich auf Servern innerhalb Europas verarbeitet.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-coffee-950 mb-3">6. Ihre Rechte als Betroffener</h2>
                <p>
                  Sie haben folgende Rechte gemäß DSGVO:<br />
                  - <strong>Auskunftsrecht (Art. 15 DSGVO):</strong> Sie haben das Recht, Auskunft über die zu Ihrer Person gespeicherten Daten zu erhalten.<br />
                  - <strong>Recht auf Berichtigung (Art. 16 DSGVO):</strong> Sie haben das Recht, unrichtige Daten berichtigen oder unvollständige Daten vervollständigen zu lassen.<br />
                  - <strong>Recht auf Löschung (Art. 17 DSGVO):</strong> Sie haben das Recht, die Löschung Ihrer Daten zu verlangen, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.<br />
                  - <strong>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO):</strong> Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer Daten zu verlangen.<br />
                  - <strong>Recht auf Datenübertragbarkeit (Art. 20 DSGVO):</strong> Sie haben das Recht, Ihre Daten in einem strukturierten, gängigen und maschinenlesbaren Format zu erhalten.<br />
                  - <strong>Widerspruchsrecht (Art. 21 DSGVO):</strong> Sie haben das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit gegen die Verarbeitung Ihrer Daten Widerspruch einzulegen.<br />
                  - <strong>Recht auf Beschwerde (Art. 77 DSGVO):</strong> Sie haben das Recht, sich bei einer Aufsichtsbehörde zu beschweren.<br />
                  <br />
                  Zur Ausübung Ihrer Rechte wenden Sie sich bitte an: rechtliches@stampedapp.de
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-coffee-950 mb-3">7. Cookies</h2>
                <p>
                  Unsere Website verwendet Cookies. Cookies sind kleine Textdateien, die auf Ihrem Endgerät gespeichert werden. Sie richten keinen Schaden an und enthalten keine Viren. Cookies dienen dazu, unser Angebot nutzerfreundlicher, effektiver und sicherer zu machen. Die meisten der von uns verwendeten Cookies sind sogenannte &quot;Session-Cookies&quot;, die nach Ende Ihres Besuchs automatisch gelöscht werden. Andere Cookies bleiben auf Ihrem Endgerät gespeichert, bis Sie diese löschen.<br />
                  <br />
                  Sie können Ihren Browser so einstellen, dass Sie über das Setzen von Cookies informiert werden und Cookies nur im Einzelfall erlauben, die Annahme von Cookies für bestimmte Fälle oder generell ausschließen sowie das automatische Löschen der Cookies beim Schließen des Browsers aktivieren. Bei der Deaktivierung von Cookies kann die Funktionalität dieser Website eingeschränkt sein.<br />
                  <br />
                  Eine detaillierte Beschreibung der verwendeten Cookies finden Sie in unserer <a href="/cookie-policy" className="text-coffee-700 underline">Cookie-Policy</a>.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-coffee-950 mb-3">8. Datensicherheit</h2>
                <p>
                  Wir verwenden innerhalb des Website-Besuchs das verbreitete SSL-Verfahren (Secure Socket Layer) in Verbindung mit der jeweils höchsten Verschlüsselungsstufe, die von Ihrem Browser unterstützt wird. In der Regel handelt es sich dabei um eine 256-Bit-Verschlüsselung. Falls Ihr Browser keine 256-Bit-Verschlüsselung unterstützt, greifen wir stattdessen auf 128-Bit-v2-Technologie zurück.<br />
                  <br />
                  Alle Daten werden ausschließlich auf Servern innerhalb Europas gespeichert und verarbeitet. Wir treffen organisatorische, vertragliche und technische Sicherheitsmaßnahmen entsprechend dem Stand der Technik, um Ihre Daten gegen Manipulation, Verlust, Zerstörung oder gegen den Zugriff unberechtigter Personen zu schützen.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-coffee-950 mb-3">9. Aktualität und Änderung dieser Datenschutzerklärung</h2>
                <p>
                  Diese Datenschutzerklärung ist aktuell gültig und hat den Stand Mai 2026. Durch die Weiterentwicklung unserer Website und Angebote oder aufgrund geänderter gesetzlicher beziehungsweise behördlicher Vorgaben kann es notwendig werden, diese Datenschutzerklärung zu ändern. Die jeweils aktuelle Datenschutzerklärung kann jederzeit auf dieser Website abgerufen werden.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-coffee-950 mb-3">10. Kontakt</h2>
                <p>
                  Wenn Sie Fragen zum Datenschutz haben, können Sie sich jederzeit an uns wenden:<br />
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
