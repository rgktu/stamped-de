"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Wie lange dauert das Setup?",
    a: "Das Setup dauert weniger als 10 Minuten. Nach der Registrierung erhalten Sie sofort Zugang zum Dashboard, können Ihre Stempelkarte gestalten und Ihren QR-Code ausdrucken — fertig.",
  },
  {
    q: "Was passiert nach der kostenlosen Testphase?",
    a: "Nach 5 Tagen haben Sie 7 weitere Tage Zeit, ein Abonnement abzuschließen. Ohne Abo werden alle Daten automatisch gelöscht. Bei rechtzeitigem Kauf bleiben Ihr gesamter Fortschritt und alle Kundendaten vollständig erhalten.",
  },
  {
    q: "Können meine Gäste die App ohne Registrierung nutzen?",
    a: "Ja — und das ist einer der größten Vorteile von Stamped. Gäste scannen einfach Ihren QR-Code und landen direkt auf ihrer Stempelkarte. Kein Download, keine Registrierung, kein Passwort nötig.",
  },
  {
    q: "Wie viele Standorte kann ich verwalten?",
    a: "Im Pro-Plan können Sie bis zu 3 Standorte verwalten. Mit dem Premium-Plan sind unbegrenzte Standorte möglich — ideal für Ketten und Franchises.",
  },
  {
    q: "Ist Stamped DSGVO-konform?",
    a: "Ja, vollständig. Alle Daten werden ausschließlich auf europäischen Servern gespeichert und verarbeitet. Stamped ist vollständig DSGVO-konform — inklusive Datenschutzerklärung, Opt-in und Löschfunktionen.",
  },
  {
    q: "Kann ich meine bestehende Stempelkarte digitalisieren?",
    a: "Absolut. Sie können das Design Ihrer bestehenden Karte als Vorlage nutzen und in Stamped nachbauen — oder gemeinsam mit uns ein frisches, modernes Design entwickeln.",
  },
  {
    q: "Was passiert, wenn ein Gast das Gerät wechselt?",
    a: "Die Stempelkarte ist an ein Konto gebunden, nicht an ein Gerät. Gäste können sich einfach neu einloggen und haben sofort wieder Zugriff auf alle ihre Stempel.",
  },
  {
    q: "Gibt es einen Kundensupport?",
    a: "Ja. Alle Pläne beinhalten E-Mail-Support. Pro-Kunden erhalten priorisierten Support, Premium-Kunden haben Zugang zu einem dedizierten Account Manager und 24/7 Support.",
  },
];

function FAQItem({ q, a, isOpen, onClick }: { q: string; a: string; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-coffee-200/70 last:border-0">
      <button
        onClick={onClick}
        className="w-full flex items-start justify-between gap-4 py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span className={`text-sm font-medium leading-relaxed transition-colors duration-200 ${isOpen ? "text-coffee-800" : "text-coffee-900/85 group-hover:text-coffee-950"}`}>
          {q}
        </span>
        <div className={`flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300 mt-0.5 ${isOpen ? "border-coffee-700 bg-coffee-100 rotate-45" : "border-coffee-300 group-hover:border-coffee-500"}`}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M5 2v6M2 5h6" stroke={isOpen ? "#5B3A29" : "#7A5238"} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-coffee-700/80 leading-relaxed max-w-2xl">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-28 bg-cream-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Left: Header */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              FAQ
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-950 tracking-tight leading-tight mb-5">
              Häufige
              <br />
              Fragen.
            </h2>
            <p className="text-coffee-800/85 text-base leading-relaxed mb-6">
              Haben Sie eine Frage, die wir noch nicht beantwortet haben? Schreiben Sie uns.
            </p>
            <a
              href="/kontakt"
              className="inline-flex items-center gap-2 text-coffee-700 hover:text-coffee-900 text-sm font-medium transition-colors duration-200 group"
            >
              Kontakt aufnehmen
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-1 transition-transform duration-200">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </motion.div>

          {/* Right: Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
          >
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                q={faq.q}
                a={faq.a}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
