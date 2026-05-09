"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  PhoneFrame,
  PlanSelectionScreen,
  BusinessInfoScreen,
  LegalInfoScreen,
  DocumentUploadScreen,
  BankAccountScreen,
  ReviewScreen,
} from "./OnboardingScreens";

const features = [
  {
    title: "Keine Hardware",
    desc: "Kein Kassenintegration, kein Gerät kaufen. Einfach QR-Code ausdrucken und los.",
  },
  {
    title: "Eigenes Branding",
    desc: "Ihre Stempelkarte in Ihren Farben, mit Ihrem Logo. 100% Ihrer Marke.",
  },
  {
    title: "Echtzeit-Einblicke",
    desc: "Sehen Sie genau, welche Kunden kommen, wie oft und wann — live im Dashboard.",
  },
  {
    title: "Automatische Belohnungen",
    desc: "Definieren Sie Regeln — Stamped übernimmt den Rest. Vollautomatisch.",
  },
  {
    title: "DSGVO-konform",
    desc: "Europäische Server, vollständige Datenschutz-Konformität. Ohne Aufwand.",
  },
  {
    title: "Mehrere Standorte",
    desc: "Alle Filialen in einem zentralen Dashboard. Skaliert mit Ihrem Unternehmen.",
  },
];

const steps = [
  {
    num: "01",
    title: "Plan wählen",
    desc: "Starten Sie 5 Tage kostenlos und entscheiden Sie sich danach für den Plan, der zu Ihrem Betrieb passt.",
    Screen: PlanSelectionScreen,
    time: "18:23",
  },
  {
    num: "02",
    title: "Geschäftsdaten angeben",
    desc: "Erzählen Sie uns kurz von Ihrem Betrieb — Name, Kategorie und Standort. Mehr brauchen wir nicht.",
    Screen: BusinessInfoScreen,
    time: "18:23",
  },
  {
    num: "03",
    title: "Rechtliches hinterlegen",
    desc: "Rechtsform, Steuernummer und USt-IdNr. — sicher übermittelt, einmalig erfasst.",
    Screen: LegalInfoScreen,
    time: "18:24",
  },
  {
    num: "04",
    title: "Dokumente hochladen",
    desc: "Gewerbeanmeldung oder Arbeitserlaubnis hochladen — verschlüsselt und nur zur Verifizierung.",
    Screen: DocumentUploadScreen,
    time: "18:24",
  },
  {
    num: "05",
    title: "Bankverbindung",
    desc: "Hinterlegen Sie Ihr Geschäftskonto für die monatliche Abrechnung — IBAN und BIC genügen.",
    Screen: BankAccountScreen,
    time: "18:25",
  },
  {
    num: "06",
    title: "Kostenpflichtig registrieren",
    desc: "Letzte Kontrolle Ihrer Daten — und mit einem Klick startet Ihre Stamped-Reise.",
    Screen: ReviewScreen,
    time: "18:25",
  },
];

export default function GastronomieContent() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-32 pb-24 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 1100px 600px at 50% 30%, #FFFBF5 0%, #FBF4E8 50%, #F4E9D6 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(91,58,41,1) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[700px] h-[400px] bg-coffee-300/30 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-cream-50/80 text-coffee-700 border border-coffee-300/50 backdrop-blur-sm shadow-sm mb-6">
              Für die Gastronomie
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-coffee-950 leading-tight tracking-tight mb-6">
              Mehr Stammgäste.
              <br />
              <span className="gradient-text">Mehr Umsatz.</span>
            </h1>
            <p className="text-coffee-800/85 text-xl max-w-2xl mx-auto leading-relaxed mb-10">
              Stamped ist das digitale Kundenbindungssystem, das speziell für die Gastronomie gebaut wurde. Einfach, schön, wirksam.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/stamped-app" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-coffee-900 hover:bg-coffee-950 text-cream-50 font-semibold rounded-xl btn-glow-primary hover:-translate-y-0.5">
                Kostenlos testen
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
              <Link href="/kontakt" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-coffee-800 hover:text-coffee-950 bg-cream-50/60 backdrop-blur-sm border border-coffee-300/50 hover:border-coffee-400/70 rounded-xl transition-all duration-200 font-medium">
                Demo anfragen
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-950 tracking-tight">Was Stamped für Sie tut.</h2>
            <p className="mt-4 text-coffee-800/80 text-lg max-w-xl mx-auto">Alles was Sie brauchen, um Kunden zu echten Stammgästen zu machen.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-6 bg-cream-50 rounded-2xl border border-coffee-200/70 shadow-warm hover:shadow-warm-lg hover:border-coffee-300 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-8 h-8 rounded-lg bg-coffee-100 border border-coffee-200/80 flex items-center justify-center mb-4">
                  <div className="w-3 h-3 rounded-full bg-coffee-700" />
                </div>
                <h3 className="text-coffee-950 font-semibold mb-2">{f.title}</h3>
                <p className="text-coffee-800/85 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works — 6 steps, real recreated UI, alternating Apple-style storytelling */}
      <section className="relative py-28 bg-cream-50 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[480px] h-[480px] bg-coffee-200/40 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[420px] h-[420px] bg-coffee-300/25 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20 max-w-2xl mx-auto"
          >
            <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              In 6 Schritten startklar
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-[3.4rem] font-bold text-coffee-950 tracking-[-0.02em] leading-[1.05]">
              So einfach geht&apos;s.
            </h2>
            <p className="mt-5 text-coffee-800/85 text-lg leading-relaxed">
              Von der Anmeldung bis zur ersten Stempelkarte — geführt, sicher, in unter 10 Minuten.
            </p>
          </motion.div>

          {/* Steps */}
          <div className="space-y-32 lg:space-y-40">
            {steps.map((step, i) => {
              const reverse = i % 2 === 1;
              const Screen = step.Screen;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                    reverse ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* Phone with recreated UI */}
                  <motion.div
                    initial={{ opacity: 0, y: 40, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="relative flex justify-center"
                  >
                    <div className="absolute inset-0 -m-12 bg-coffee-300/25 rounded-[100px] blur-3xl pointer-events-none" />
                    <PhoneFrame time={step.time}>
                      <Screen />
                    </PhoneFrame>
                  </motion.div>

                  {/* Copy */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, delay: 0.25 }}
                    className={reverse ? "lg:pr-8" : "lg:pl-8"}
                  >
                    <div className="inline-flex items-center gap-3 mb-6">
                      <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-coffee-900 text-cream-50 font-bold text-base shadow-warm">
                        {step.num}
                      </div>
                      <span className="text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em]">
                        Schritt {step.num} von 06
                      </span>
                    </div>

                    <h3 className="text-3xl md:text-4xl lg:text-[2.5rem] font-bold text-coffee-950 leading-[1.1] tracking-[-0.02em] mb-5">
                      {step.title}
                    </h3>
                    <p className="text-coffee-800/85 text-base lg:text-lg leading-relaxed max-w-md">
                      {step.desc}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-32 text-center"
          >
            <div className="inline-flex flex-col sm:flex-row gap-4 items-center">
              <Link
                href="/stamped-app"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-coffee-900 hover:bg-coffee-950 text-cream-50 font-semibold rounded-xl btn-glow-primary hover:-translate-y-0.5 text-base"
              >
                Jetzt loslegen
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <span className="text-coffee-700/85 text-sm">
                In unter 10 Minuten startklar — ohne Kreditkarte.
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
