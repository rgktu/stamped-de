"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const plans = [
  {
    name: "Kostenlos testen",
    price: "0",
    period: "5 Tage",
    sub: "Keine Kreditkarte erforderlich",
    description: "Testen Sie Stamped risikofrei — sehen Sie selbst, wie einfach digitale Kundenbindung sein kann.",
    features: [
      "1 Standort",
      "Digitale Stempelkarte",
      "QR-Code Scan",
      "Bis zu 50 Kunden",
      "E-Mail Support",
    ],
    cta: "Jetzt testen",
    href: "/stamped-app",
    featured: false,
    badge: null,
  },
  {
    name: "Pro",
    price: "19",
    period: "pro Monat",
    sub: "Monatlich kündbar",
    description: "Perfekt für Gastronomiebetriebe, die Kundenbindung professionell betreiben möchten.",
    features: [
      "Bis zu 3 Standorte",
      "Unbegrenzte Kunden",
      "Push-Benachrichtigungen",
      "Analysen & Berichte",
      "Individuelle Belohnungen",
      "Priorisierter Support",
    ],
    cta: "Pro wählen",
    href: "/stamped-app",
    featured: true,
    badge: "Beliebteste Wahl",
  },
  {
    name: "Premium",
    price: "34",
    period: "pro Monat",
    sub: "Monatlich kündbar",
    description: "Für Ketten, Franchises und ambitionierte Gastronomen, die das Maximum herausholen.",
    features: [
      "Unbegrenzte Standorte",
      "Eigenes Branding & Logo",
      "Erweiterte Analysen",
      "API-Zugang",
      "Kampagnen-Manager",
      "Dedizierter Account Manager",
      "24/7 Support",
    ],
    cta: "Premium wählen",
    href: "/stamped-app",
    featured: false,
    badge: null,
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
};

export default function Pricing() {
  return (
    <section
      className="relative py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #FBF4E8 0%, #F4E9D6 100%)",
      }}
    >
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-coffee-300/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Preise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-950 tracking-tight leading-tight">
            Transparent und fair.
          </h2>
          <p className="mt-5 text-coffee-800/80 text-lg max-w-lg mx-auto leading-relaxed">
            Starten Sie 5 Tage kostenlos — ohne Kreditkarte. Wählen Sie danach den Plan, der zu Ihnen passt.
          </p>
        </motion.div>

        {/* Plans — Kostenlos & Premium identical, Pro highlighted */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={itemVariants}
              className={`relative flex flex-col rounded-3xl p-8 transition-all duration-300 ${
                plan.featured
                  ? "bg-coffee-900 border-2 border-coffee-700 shadow-warm-lg lg:-translate-y-6 ring-1 ring-coffee-400/30 hover:-translate-y-7"
                  : "bg-cream-50 border border-coffee-200/70 shadow-warm hover:-translate-y-1 hover:shadow-warm-lg hover:border-coffee-300"
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-coffee-300 text-coffee-950 text-xs font-bold rounded-full shadow-warm">
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                      <path d="M6 1l1.2 2.4L10 4.3l-2 1.9.5 2.7L6 7.7 3.5 8.9l.5-2.7-2-1.9 2.8-.9L6 1z" fill="currentColor" />
                    </svg>
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan name */}
              <div className="mb-5">
                <h3 className={`text-xs font-bold uppercase tracking-widest mb-3 ${plan.featured ? "text-coffee-200" : "text-coffee-700"}`}>
                  {plan.name}
                </h3>
                <div className="flex items-end gap-1">
                  <span className={`text-5xl font-bold tracking-tight leading-none ${plan.featured ? "text-cream-50" : "text-coffee-950"}`}>
                    {plan.price === "0" ? "Gratis" : `${plan.price}€`}
                  </span>
                  {plan.price !== "0" && (
                    <span className={`text-sm pb-1 ml-0.5 ${plan.featured ? "text-coffee-200" : "text-coffee-800/90"}`}>
                      /{plan.period}
                    </span>
                  )}
                </div>
                {plan.price === "0" && (
                  <span className={`text-sm mt-0.5 inline-block ${plan.featured ? "text-coffee-200" : "text-coffee-800/90"}`}>
                    für {plan.period}
                  </span>
                )}
                <p className={`text-xs mt-1 ${plan.featured ? "text-coffee-300/95" : "text-coffee-700/85"}`}>
                  {plan.sub}
                </p>
              </div>

              <p className={`text-sm leading-relaxed mb-6 ${plan.featured ? "text-cream-50/90" : "text-coffee-800/85"}`}>
                {plan.description}
              </p>

              <div className={`h-px mb-6 ${plan.featured ? "bg-coffee-600/60" : "bg-coffee-200/80"}`} />

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${plan.featured ? "bg-coffee-300/30 ring-1 ring-coffee-300/40" : "bg-coffee-100 ring-1 ring-coffee-200"}`}>
                      <svg width="9" height="9" viewBox="0 0 8 8" fill="none">
                        <path d="M1.5 4l2 2 3-3" stroke={plan.featured ? "#E8D2B8" : "#5B3A29"} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className={`text-sm ${plan.featured ? "text-cream-50" : "text-coffee-800"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href={plan.href}
                className={`block w-full text-center px-5 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 ${
                  plan.featured
                    ? "bg-coffee-200 hover:bg-cream-50 text-coffee-950 shadow-lg hover:shadow-xl"
                    : "bg-coffee-900 hover:bg-coffee-950 text-cream-50 btn-glow-primary"
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Trial disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 max-w-2xl mx-auto text-center"
        >
          <div className="inline-flex items-start gap-3 px-6 py-4 bg-cream-50 rounded-2xl border border-coffee-200 shadow-warm">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-coffee-800 flex-shrink-0 mt-0.5">
              <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.6" />
              <path d="M9 6v4M9 12v.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <p className="text-coffee-800/90 text-sm leading-relaxed text-left">
              <strong className="text-coffee-950">Testphase:</strong> Nach 5 Tagen haben Sie 7 weitere Tage, um ein Abo abzuschließen. Ohne Abonnement werden Ihre Daten gelöscht. Bei rechtzeitigem Kauf bleiben alle Daten vollständig erhalten.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
