"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const perks = [
  { title: "Mitgestalten", desc: "Ihre Erfahrungen prägen die Roadmap, Sie entscheiden mit, was als Nächstes gebaut wird." },
  { title: "Lebenslang vergünstigt", desc: "Testpartner sichern sich dauerhaft reduzierte Konditionen, sobald Stamped offiziell startet." },
  { title: "Persönlicher Kontakt", desc: "Direkter Draht zum Gründerteam, kein Ticket-System, keine Wartezeit." },
];

export default function Testkunde() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [restaurant, setRestaurant] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      restaurant: String(form.get("restaurant") || ""),
      email: String(form.get("email") || ""),
      website: String(form.get("website") || ""),
    };

    try {
      const response = await fetch("/api/testkunde", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Die Anfrage konnte nicht gesendet werden.");
      }

      setSent(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Die Anfrage konnte nicht gesendet werden.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="testkunde"
      className="relative py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #FBF4E8 0%, #F4E9D6 60%, #ECDCC0 100%)",
      }}
    >
      {/* Soft warm glow accents */}
      <div className="absolute -top-40 -left-32 w-[520px] h-[520px] bg-coffee-300/35 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-20 w-[480px] h-[480px] bg-coffee-200/40 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Left: Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-cream-50/80 text-coffee-700 border border-coffee-300/40 backdrop-blur-sm shadow-sm mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Limitierte Plätze · Frühphase
            </span>

            <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-coffee-950 leading-[1.05] tracking-[-0.02em] mb-6">
              Gemeinsam mit
              <br />
              <span className="gradient-text">unseren Testkunden.</span>
            </h2>

            <p className="text-coffee-700/80 text-lg leading-relaxed mb-8 max-w-lg">
              Weil wir Stamped nicht nur <em className="not-italic font-semibold text-coffee-900">für</em> Gastronomie entwickeln, sondern <em className="not-italic font-semibold text-coffee-900">gemeinsam mit ihr</em>, prägt Ihre Stimme jede Funktion vom QR-Code bis zur digitalen Stempelkarte.
            </p>

            <div className="space-y-5">
              {perks.map((perk, i) => (
                <motion.div
                  key={perk.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-coffee-700 flex items-center justify-center text-cream-50 mt-0.5 shadow-warm">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M3 7l3 3 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-coffee-900 font-semibold text-base mb-1">{perk.title}</div>
                    <p className="text-coffee-800/80 text-sm leading-relaxed">{perk.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Application card (glassmorphism) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            className="relative"
          >
            {/* Decorative behind */}
            <div className="absolute -inset-4 bg-gradient-to-br from-cream-50/40 via-transparent to-coffee-300/20 rounded-[2rem] blur-2xl pointer-events-none" />

            <div className="relative glass-cream rounded-3xl p-8 md:p-10">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-coffee-700 flex items-center justify-center mx-auto mb-5 shadow-warm-lg">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M6 14l6 6 10-10" stroke="#FBF4E8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="text-coffee-950 text-2xl font-bold mb-2">Willkommen an Bord.</div>
                  <p className="text-coffee-800/85 text-sm leading-relaxed max-w-sm mx-auto">
                    Wir melden uns persönlich innerhalb von 48 Stunden, und besprechen die nächsten Schritte mit Ihnen.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="mb-6">
                    <div className="text-coffee-950 text-2xl font-bold mb-2 tracking-tight">Testkunde werden.</div>
                    <p className="text-coffee-800/80 text-sm leading-relaxed">
                      Erzählen Sie uns kurz von Ihrem Gastronomiebetrieb, wir melden uns persönlich.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-coffee-700/80 text-xs font-semibold uppercase tracking-widest mb-2">
                        Ihr Name
                      </label>
                      <input
                        name="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="Max Mustermann"
                        className="w-full px-4 py-3 bg-cream-50/70 border border-coffee-300/40 rounded-xl text-coffee-950 text-sm placeholder:text-coffee-500/50 focus:outline-none focus:border-coffee-700 focus:ring-2 focus:ring-coffee-700/15 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-coffee-700/80 text-xs font-semibold uppercase tracking-widest mb-2">
                        Gastronomiebetrieb
                      </label>
                      <input
                        name="restaurant"
                        type="text"
                        value={restaurant}
                        onChange={(e) => setRestaurant(e.target.value)}
                        required
                        placeholder="Restaurant Beispiel, München"
                        className="w-full px-4 py-3 bg-cream-50/70 border border-coffee-300/40 rounded-xl text-coffee-950 text-sm placeholder:text-coffee-500/50 focus:outline-none focus:border-coffee-700 focus:ring-2 focus:ring-coffee-700/15 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-coffee-700/80 text-xs font-semibold uppercase tracking-widest mb-2">
                        E-Mail
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="max@cafe-beispiel.de"
                        className="w-full px-4 py-3 bg-cream-50/70 border border-coffee-300/40 rounded-xl text-coffee-950 text-sm placeholder:text-coffee-500/50 focus:outline-none focus:border-coffee-700 focus:ring-2 focus:ring-coffee-700/15 transition-all"
                      />
                    </div>
                  </div>

                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  {error && (
                    <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3.5 bg-coffee-900 hover:bg-coffee-950 text-cream-50 font-semibold rounded-xl btn-glow-primary hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                  >
                    {loading ? "Wird gesendet..." : "Anfrage senden"}
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  <p className="mt-4 text-center text-coffee-700/85 text-xs">
                    Keine Verpflichtung. Keine Kreditkarte. Nur ein erstes Gespräch.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
