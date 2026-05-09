"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function KontaktContent() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-32 pb-16 overflow-hidden text-center"
        style={{
          background:
            "radial-gradient(ellipse 900px 500px at 50% 30%, #FFFBF5 0%, #FBF4E8 50%, #F4E9D6 100%)",
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[400px] bg-coffee-300/30 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-2xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-cream-50/80 text-coffee-700 border border-coffee-300/50 backdrop-blur-sm shadow-sm mb-6">
              Kontakt
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-coffee-950 tracking-tight leading-tight mb-5">
              Schreiben Sie uns.
            </h1>
            <p className="text-coffee-800/85 text-xl leading-relaxed">
              Wir antworten innerhalb von 24 Stunden — versprochen.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact form + info */}
      <section className="py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-3xl font-bold text-coffee-950 mb-6">Wir sind für Sie da.</h2>
              <p className="text-coffee-800/85 leading-relaxed mb-10">
                Ob Sie Fragen zu Stamped haben, eine Demo wünschen oder technische Unterstützung benötigen — unser Team hilft Ihnen gerne weiter.
              </p>

              <div className="space-y-6">
                {[
                  { label: "E-Mail", value: "hallo@stamped.de", desc: "Für allgemeine Anfragen" },
                  { label: "Support", value: "support@stamped.de", desc: "Für technische Fragen" },
                  { label: "Antwortzeit", value: "< 24 Stunden", desc: "An Werktagen" },
                ].map(({ label, value, desc }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-coffee-100 border border-coffee-200/80 flex items-center justify-center flex-shrink-0">
                      <div className="w-3 h-3 rounded-full bg-coffee-700" />
                    </div>
                    <div>
                      <div className="text-coffee-700 text-xs uppercase tracking-widest mb-0.5 font-semibold">{label}</div>
                      <div className="text-coffee-950 font-semibold">{value}</div>
                      <div className="text-coffee-800/80 text-sm">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              {sent ? (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center p-10 bg-cream-100 rounded-2xl border border-coffee-200/70 shadow-warm">
                    <div className="w-16 h-16 rounded-full bg-coffee-700 flex items-center justify-center mx-auto mb-5 shadow-warm-lg">
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                        <path d="M6 14l6 6 10-10" stroke="#FBF4E8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <h3 className="text-coffee-950 text-xl font-bold mb-2">Vielen Dank!</h3>
                    <p className="text-coffee-800/85">Ihre Nachricht wurde übermittelt. Wir melden uns innerhalb von 24 Stunden.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-cream-100 rounded-2xl border border-coffee-200/70 shadow-warm p-8 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-coffee-700 text-sm font-semibold mb-2">Vorname</label>
                      <input
                        type="text"
                        required
                        placeholder="Max"
                        className="w-full px-4 py-3 bg-cream-50 border border-coffee-300/50 rounded-xl text-coffee-950 text-sm placeholder:text-coffee-500/60 focus:outline-none focus:border-coffee-700 focus:ring-2 focus:ring-coffee-700/15 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-coffee-700 text-sm font-semibold mb-2">Nachname</label>
                      <input
                        type="text"
                        required
                        placeholder="Mustermann"
                        className="w-full px-4 py-3 bg-cream-50 border border-coffee-300/50 rounded-xl text-coffee-950 text-sm placeholder:text-coffee-500/60 focus:outline-none focus:border-coffee-700 focus:ring-2 focus:ring-coffee-700/15 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-coffee-700 text-sm font-semibold mb-2">E-Mail-Adresse</label>
                    <input
                      type="email"
                      required
                      placeholder="max@cafe-beispiel.de"
                      className="w-full px-4 py-3 bg-cream-50 border border-coffee-300/50 rounded-xl text-coffee-950 text-sm placeholder:text-coffee-500/60 focus:outline-none focus:border-coffee-700 focus:ring-2 focus:ring-coffee-700/15 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-coffee-700 text-sm font-semibold mb-2">Betreff</label>
                    <select className="w-full px-4 py-3 bg-cream-50 border border-coffee-300/50 rounded-xl text-coffee-950 text-sm focus:outline-none focus:border-coffee-700 focus:ring-2 focus:ring-coffee-700/15 transition-all appearance-none">
                      <option>Allgemeine Anfrage</option>
                      <option>Demo anfragen</option>
                      <option>Technischer Support</option>
                      <option>Partnerschaft</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-coffee-700 text-sm font-semibold mb-2">Nachricht</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Wie können wir Ihnen helfen?"
                      className="w-full px-4 py-3 bg-cream-50 border border-coffee-300/50 rounded-xl text-coffee-950 text-sm placeholder:text-coffee-500/60 focus:outline-none focus:border-coffee-700 focus:ring-2 focus:ring-coffee-700/15 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-coffee-900 hover:bg-coffee-950 text-cream-50 font-semibold rounded-xl btn-glow-primary hover:-translate-y-0.5"
                  >
                    Nachricht senden
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
