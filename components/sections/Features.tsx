"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const features = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="2" y="5" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 9h18" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="6" cy="14" r="1.5" fill="currentColor" opacity="0.7" />
        <circle cx="10" cy="14" r="1.5" fill="currentColor" opacity="0.7" />
        <circle cx="14" cy="14" r="1.5" fill="currentColor" opacity="0.7" />
      </svg>
    ),
    title: "Digitale Stempelkarten",
    desc: "Maßgeschneiderte Karten für Ihr Unternehmen, mit Ihrem Logo und Farben.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="12" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="3" y="12" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="14" y="14" width="3" height="3" fill="currentColor" rx="0.5" />
        <path d="M12 16h2M16 12v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "QR-Code Scan",
    desc: "Kunden scannen Ihren QR-Code, in unter 3 Sekunden gestempelt.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13.73 21a2 2 0 01-3.46 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Push-Benachrichtigungen",
    desc: "Erinnern Sie Kunden automatisch an ihre Karte und Belohnungen.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Kundenbindung",
    desc: "Echte Loyalität aufbauen, mit personalisierten Belohnungen.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Analysen & Statistiken",
    desc: "Besuche, Belohnungen, Stammkundenrate, alles auf einen Blick.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    title: "Mehrere Standorte",
    desc: "Perfekt für Ketten, alle Standorte zentral verwalten.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M1 4v16h22V4H1zM1 4l11 9 11-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Echtzeit-Verwaltung",
    desc: "Alle Stempel, Belohnungen und Kundendaten sofort im Blick.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="2" y="3" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 21h6M11 17v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M6 8h4M6 11h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Modernes Dashboard",
    desc: "Übersichtliches Web-Dashboard, kein Training nötig.",
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
};

const MOBILE_VISIBLE = 3;

export default function Features() {
  const [expanded, setExpanded] = useState(false);
  const initial = features.slice(0, MOBILE_VISIBLE);
  const extra = features.slice(MOBILE_VISIBLE);

  return (
    <section id="features" className="py-28 bg-cream-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Funktionen
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-950 tracking-tight leading-tight">
            Alles, was Sie brauchen.
            <br />
            <span className="gradient-text">Nichts, was Sie nicht brauchen.</span>
          </h2>
          <p className="mt-5 text-coffee-800/80 text-lg max-w-xl mx-auto leading-relaxed">
            Stamped ist für den Gastronomiealltag gemacht und verbindet digitale Stempelkarten, QR-Code-Scan, Kundenbindung und einfache Verwaltung in einem zuverlässigen System.
          </p>
        </motion.div>

        {/* First 3 items, always visible */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {initial.map((feature, i) => (
            <FeatureCard key={i} feature={feature} variants={itemVariants} />
          ))}

          {/* Extra items, always shown on sm+ via the same grid; on mobile, toggle */}
          {extra.map((feature, i) => (
            <div
              key={i + MOBILE_VISIBLE}
              className={`${expanded ? "block" : "hidden"} sm:block`}
            >
              <FeatureCard feature={feature} variants={itemVariants} />
            </div>
          ))}
        </motion.div>

        {/* Mobile-only fade gradient when collapsed */}
        {!expanded && (
          <div className="sm:hidden h-12 -mt-12 bg-gradient-to-b from-transparent to-cream-100 pointer-events-none relative z-10" />
        )}

        {/* Mobile-only toggle */}
        <div className="sm:hidden mt-8 flex justify-center">
          <button
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-coffee-900 hover:bg-coffee-950 text-cream-50 text-sm font-semibold rounded-xl btn-glow-primary transition-all duration-300"
            aria-expanded={expanded}
          >
            {expanded ? "Weniger anzeigen" : `Mehr anzeigen (+${extra.length})`}
            <motion.svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </motion.svg>
          </button>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  variants,
}: {
  feature: { icon: React.ReactNode; title: string; desc: string };
  variants: typeof itemVariants;
}) {
  return (
    <motion.div
      variants={variants}
      className="group p-6 rounded-2xl bg-cream-50 border border-coffee-200/70 shadow-warm hover:shadow-warm-lg hover:border-coffee-300 hover:-translate-y-1.5 transition-all duration-300 cursor-default h-full"
    >
      <div className="w-10 h-10 rounded-xl bg-coffee-100 border border-coffee-200/80 flex items-center justify-center text-coffee-700 mb-5 group-hover:bg-coffee-200 group-hover:scale-110 transition-all duration-300">
        {feature.icon}
      </div>
      <div className="text-coffee-950 font-semibold text-[0.9rem] mb-2 leading-snug">
        {feature.title}
      </div>
      <p className="text-coffee-800/85 text-sm leading-relaxed">{feature.desc}</p>
    </motion.div>
  );
}
