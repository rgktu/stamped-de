"use client";

import { motion } from "framer-motion";
import { PhoneFrame } from "@/components/PhoneFrame";
import {
  CombinedOnboardingScreen,
  EntdeckenDashboardScreen,
  QRCodeSheetScreen,
} from "./CustomerOnboardingScreens";

const benefits = [
  { title: "Immer dabei", desc: "Ihre Stempelkarten sind auf dem Smartphone, nicht mehr in der Brieftasche. Nie wieder vergessen, nie wieder verlieren." },
  { title: "Sofort scannen", desc: "Einfach QR-Code scannen, Stempel sammeln. Kein Download, keine Registrierung nötig." },
  { title: "Belohnungen automatisch", desc: "Sobald Sie genug Stempel gesammelt haben, wird Ihre Belohnung automatisch freigeschaltet." },
  { title: "Alle Lieblingsorte", desc: "Führen Sie Karten von mehreren Gastronomiebetrieben gleichzeitig, alles in einer App." },
  { title: "Benachrichtigungen", desc: "Erhalten Sie eine Erinnerung, wenn ein Stempel fehlt oder eine Belohnung auf Sie wartet." },
  { title: "Datenschutz first", desc: "Ihre Daten bleiben Ihre Daten. Stamped ist vollständig DSGVO-konform." },
];

const steps = [
  {
    num: "01",
    title: "Profil einrichten",
    desc: "Konto, Interessen, Umkreis und Mitteilungen, der gesamte Onboarding-Flow in einem Bildschirm. In unter einer Minute startklar.",
    Screen: CombinedOnboardingScreen,
    time: "19:00",
  },
  {
    num: "02",
    title: "Geschäfte entdecken",
    desc: "Suche, filtere und markiere Lieblingsorte als Favoriten. Die Tab-Leiste am unteren Rand führt dich zu allem Wichtigen.",
    Screen: EntdeckenDashboardScreen,
    time: "19:01",
  },
  {
    num: "03",
    title: "QR-Code beim Kauf zeigen",
    desc: "Beim Kassentisch zeigst du deinen persönlichen QR-Code, der Mitarbeiter scannt ihn und du sammelst sofort Stempel.",
    Screen: QRCodeSheetScreen,
    time: "19:01",
  },
];

export default function KundenContent() {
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
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[700px] h-[400px] bg-coffee-300/30 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-cream-50/80 text-coffee-700 border border-coffee-300/50 backdrop-blur-sm shadow-sm mb-6">
              Für Gäste
            </span>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-coffee-950 leading-tight tracking-tight mb-8">
              Nie wieder die digitale
              <br />
              <span className="gradient-text">Stempelkarte verlieren.</span>
            </h2>
            <p className="text-coffee-800/85 text-xl max-w-3xl mx-auto leading-relaxed">
              Die innovative Stamped App für digitale Stempelkarten revolutioniert den Alltag Ihrer Gäste, indem sie sicherstellt, dass wertvolle Treuepunkte niemals wieder verloren gehen oder im entscheidenden Moment an der Kasse vergessen werden. Wir transformieren die klassische Kundenbindung für lokale Betriebe in ein modernes, vollständig digitales Erlebnis und garantieren, dass attraktive Belohnungen für Ihre treuesten Stammkunden jederzeit griffbereit auf dem Smartphone zur Verfügung stehen.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-cream-100" aria-labelledby="benefits-heading">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-14">
            <h2 id="benefits-heading" className="text-4xl md:text-5xl font-bold text-coffee-950 tracking-tight">Vorteile der digitalen Stempelkarte für Gäste.</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="p-6 bg-cream-50 rounded-2xl border border-coffee-200/70 shadow-warm hover:shadow-warm-lg hover:-translate-y-1 transition-all duration-300 hover:border-coffee-300"
              >
                <div className="w-8 h-1 bg-coffee-700 rounded-full mb-5" />
                <h3 className="text-coffee-950 font-semibold mb-2">{b.title}</h3>
                <p className="text-coffee-800/85 text-sm leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* So einfach funktioniert es, 3 step Apple-style flow */}
      <section className="relative py-28 bg-cream-50 overflow-hidden" aria-labelledby="how-it-works">
        <div className="absolute -top-40 left-1/4 w-[480px] h-[480px] bg-coffee-200/40 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[420px] h-[420px] bg-coffee-300/25 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20 max-w-2xl mx-auto"
          >
            <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              In 3 Schritten startklar
            </span>
            <h2 id="how-it-works" className="text-4xl md:text-5xl lg:text-[3.4rem] font-bold text-coffee-950 tracking-[-0.02em] leading-[1.05]">
              Die intuitive Funktionsweise des digitalen Stempelsammelns.
            </h2>
            <p className="mt-6 text-coffee-800/85 text-lg leading-relaxed max-w-3xl mx-auto">
              Der reibungslose Umstieg auf unser innovatives System erfordert von Ihren Gästen weder einen zeitaufwendigen App-Download noch ein mühsames Passwort-Management, wodurch der gesamte Prozess von der ersten Anmeldung bis zur erfolgreichen Einlösung der ersten Belohnung absolut stressfrei und ohne unnötigen Aufwand erfolgt.
            </p>
          </motion.div>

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
                    <div className="relative">
                      <PhoneFrame time={step.time}>
                        <Screen />
                      </PhoneFrame>
                    </div>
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
                        Schritt {step.num} von 03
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
        </div>
      </section>
    </>
  );
}
