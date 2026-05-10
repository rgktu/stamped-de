"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const customerBenefits = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M5 10l3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Nie wieder verlieren",
    desc: "Die Stempelkarte ist immer auf dem Smartphone, unverlierbar und immer dabei.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L10 14.5 5.2 16.9l.9-5.4L2.2 7.7l5.4-.8L10 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Belohnungen immer verfügbar",
    desc: "Punkte und Prämien direkt in der App, einlösbar wann immer Sie möchten.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="3" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 3v2M10 15v2M3 10h2M15 10h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Einfach scannen, fertig",
    desc: "Kein Registrieren, kein Passwort. Einfach QR-Code scannen, das war's.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M18 8A8 8 0 014 10m14-2c0-4.4-3.6-8-8-8M2 12a8 8 0 0014-2M2 12c0 4.4 3.6 8 8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Alle Lieblingsorte an einem Ort",
    desc: "Stempelkarten von verschiedenen Gastronomiebetrieben in einer einzigen App.",
  },
];

export default function Customer() {
  return (
    <section className="relative py-28 bg-cream-50 overflow-hidden">
      <div className="absolute -top-40 -right-32 w-[520px] h-[520px] bg-coffee-200/40 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          >
            <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              Für Ihre Gäste
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-950 leading-tight tracking-tight mb-6">
              Nie wieder eine
              <br />
              <span className="gradient-text">Stempelkarte vergessen.</span>
            </h2>
            <p className="text-coffee-800/85 text-lg leading-relaxed mb-10 max-w-md">
              Ihre Gäste lieben Belohnungen, möchten aber nicht an Papierkarten denken müssen, deshalb macht Stamped digitale Kundenbindung so einfach wie eine Textnachricht.
            </p>

            <div className="space-y-6 mb-10">
              {customerBenefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.09 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-coffee-100 border border-coffee-200/80 flex items-center justify-center text-coffee-700">
                    {benefit.icon}
                  </div>
                  <div>
                    <div className="text-coffee-950 font-semibold text-sm mb-1">{benefit.title}</div>
                    <p className="text-coffee-800/80 text-sm leading-relaxed">{benefit.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link
              href="/kunden"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-coffee-900 hover:bg-coffee-950 text-cream-50 font-semibold rounded-xl btn-glow-primary hover:-translate-y-0.5"
            >
              Mehr für Gäste
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 -m-8 bg-coffee-300/30 rounded-[80px] blur-3xl" />

              {/* Stacked cards */}
              <div className="relative">
                <div className="absolute -top-4 left-4 right-0 h-40 bg-coffee-200/70 rounded-2xl border border-coffee-300/40 rotate-3 opacity-60" />
                <div className="absolute -top-2 left-2 right-0 h-40 bg-cream-50 rounded-2xl border border-coffee-200/60 rotate-1 opacity-80" />

                <div className="relative bg-gradient-to-br from-coffee-700 to-coffee-900 rounded-2xl p-6 w-72 shadow-warm-lg animate-float-slow">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className="text-coffee-300/70 text-[10px] uppercase tracking-wider mb-1">Stempelkarte</div>
                      <div className="text-cream-50 font-bold">Café Rosé München</div>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-coffee-500/30 border border-coffee-400/30 flex items-center justify-center">
                      <div className="w-5 h-5 rounded-full border-2 border-coffee-300" />
                    </div>
                  </div>

                  <div className="grid grid-cols-5 gap-2.5 mb-5">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div
                        key={i}
                        className={`aspect-square rounded-full flex items-center justify-center ${
                          i < 8 ? "bg-coffee-300 shadow-sm" : "border-2 border-coffee-500/40"
                        }`}
                      >
                        {i < 8 && (
                          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                            <path d="M1.5 4l2 2 3-3" stroke="#5B3A29" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-coffee-300/80 text-xs">8 von 10 Stempeln</span>
                    <div className="px-3 py-1 bg-coffee-400/30 rounded-full">
                      <span className="text-coffee-100 text-xs font-medium">Noch 2!</span>
                    </div>
                  </div>
                </div>

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-6 -right-8 bg-cream-50 rounded-2xl shadow-warm-lg border border-coffee-200/70 p-3.5 w-52"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-coffee-100 flex items-center justify-center flex-shrink-0">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M9 2l1.8 3.6L15 6.5l-3 2.9.7 4.1L9 11.4l-3.7 2.1.7-4.1L3 6.5l4.2-.9L9 2z" fill="#7A5238" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-coffee-950 text-xs font-bold">Belohnung freigeschaltet!</div>
                      <div className="text-coffee-600/80 text-[10px] mt-0.5">1 Gratis-Kaffee wartet</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
