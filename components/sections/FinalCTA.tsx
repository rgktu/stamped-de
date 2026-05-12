"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function FinalCTA() {
  return (
    <section
      className="relative py-32 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 1000px 700px at 50% 30%, #FBF4E8 0%, #F4E9D6 50%, #ECDCC0 100%)",
      }}
    >
      {/* Warm radial glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[500px] bg-coffee-300/35 rounded-full blur-[120px]" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px divider-warm" />
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(91,58,41,1) 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-cream-50/80 text-coffee-700 border border-coffee-300/50 backdrop-blur-sm shadow-sm mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-coffee-500 animate-pulse" />
            5 Tage kostenlos. Kein Risiko.
          </span>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-coffee-950 leading-[1.04] tracking-tight mb-6">
            Starten Sie heute.
            <br />
            <span className="gradient-text">Kostenlos.</span>
          </h2>

          <p className="text-coffee-800/85 text-xl leading-relaxed max-w-xl mx-auto mb-12">
            Testen Sie Stamped 5 Tage lang ohne Kreditkarte und ohne Verpflichtung, damit Sie die digitale Stempelkarte direkt im Alltag erleben können.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/stamped-app"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-coffee-900 hover:bg-coffee-950 text-cream-50 font-semibold rounded-xl btn-glow-primary hover:-translate-y-0.5 text-base"
            >
              Kostenlose Testphase starten
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-coffee-800 hover:text-coffee-950 bg-cream-50/60 backdrop-blur-sm border border-coffee-300/50 hover:border-coffee-400/70 rounded-xl transition-all duration-200 text-base font-medium"
            >
              Persönliche Beratung anfragen
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-coffee-700/65 text-sm">
            {[
              "Keine Kreditkarte",
              "DSGVO-konform",
              "Setup in 10 Minuten",
              "Europäische Server",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                  <path d="M4.5 7l2 2 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
