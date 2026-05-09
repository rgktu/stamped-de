import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Datenschutz – Stamped",
  description: "Datenschutzerklärung von Stamped. Erfahren Sie, wie wir mit Ihren Daten umgehen.",
};

export default function DatenschutzPage() {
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
              {[
                {
                  title: "1. Verantwortlicher",
                  content: "Verantwortlicher für die Verarbeitung personenbezogener Daten auf dieser Website ist: Stamped GmbH, Musterstraße 1, 80331 München, Deutschland. E-Mail: datenschutz@stamped.de",
                },
                {
                  title: "2. Erhebung und Speicherung personenbezogener Daten",
                  content: "Beim Besuch unserer Website werden durch den Webbrowser automatisch Informationen an den Server unserer Website gesendet. Diese Informationen werden temporär in einem sogenannten Logfile gespeichert. Folgende Informationen werden dabei ohne Ihr Zutun erfasst und bis zur automatisierten Löschung gespeichert: IP-Adresse des anfragenden Rechners, Datum und Uhrzeit des Zugriffs, Name und URL der abgerufenen Datei, Website, von der aus der Zugriff erfolgt (Referrer-URL), verwendeter Browser und ggf. das Betriebssystem Ihres Rechners sowie der Name Ihres Access-Providers.",
                },
                {
                  title: "3. Ihre Rechte als Betroffener",
                  content: "Sie haben das Recht auf Auskunft über die zu Ihrer Person gespeicherten Daten (Art. 15 DSGVO), das Recht auf Berichtigung unrichtiger Daten (Art. 16 DSGVO), das Recht auf Löschung (Art. 17 DSGVO), das Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO) sowie das Recht auf Datenübertragbarkeit (Art. 20 DSGVO). Zur Ausübung Ihrer Rechte wenden Sie sich bitte an: datenschutz@stamped.de",
                },
                {
                  title: "4. Cookies",
                  content: "Unsere Website verwendet Cookies. Hierbei handelt es sich um kleine Dateien, die Ihr Browser automatisch erstellt und die auf Ihrem Endgerät gespeichert werden. Cookies richten auf Ihrem Endgerät keinen Schaden an, enthalten keine Viren, Trojaner oder sonstige Schadsoftware. Im Cookie werden Informationen abgelegt, die sich jeweils im Zusammenhang mit dem spezifisch eingesetzten Endgerät ergeben.",
                },
                {
                  title: "5. Datensicherheit",
                  content: "Wir verwenden innerhalb des Website-Besuchs das verbreitete SSL-Verfahren (Secure Socket Layer) in Verbindung mit der jeweils höchsten Verschlüsselungsstufe, die von Ihrem Browser unterstützt wird. Alle Daten werden ausschließlich auf europäischen Servern gespeichert.",
                },
                {
                  title: "6. Kontakt",
                  content: "Wenn Sie Fragen zum Datenschutz haben, schreiben Sie uns bitte an datenschutz@stamped.de oder nutzen Sie das Kontaktformular auf unserer Website.",
                },
              ].map(({ title, content }) => (
                <div key={title}>
                  <h2 className="text-xl font-bold text-coffee-950 mb-3">{title}</h2>
                  <p>{content}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
