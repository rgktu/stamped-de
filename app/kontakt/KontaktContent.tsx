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
    <main
      className="relative min-h-screen overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 1400px 900px at 50% 0%, #3D2718 0%, #2C1A11 35%, #1A0F08 75%)",
      }}
    >
      {/* Layered backdrop effects */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(232,210,184,1) 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />
      <div className="absolute -top-40 -left-32 w-[620px] h-[620px] bg-coffee-700/40 rounded-full blur-[160px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/3 -right-20 w-[520px] h-[520px] bg-coffee-600/35 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[480px] h-[480px] bg-coffee-500/25 rounded-full blur-[140px] pointer-events-none" />

      {/* Hero header */}
      <section className="relative pt-32 pb-12 text-center px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-cream-50/10 backdrop-blur-md text-coffee-200 border border-coffee-400/30 shadow-warm mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-coffee-300 animate-pulse" />
            Kontakt
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-bold text-cream-50 tracking-[-0.02em] leading-[1.05] mb-5">
            Schreiben Sie uns.
          </h1>
          <p className="text-coffee-200 text-xl leading-relaxed max-w-xl mx-auto">
            Wir antworten innerhalb von 24 Stunden — versprochen.
          </p>
        </motion.div>
      </section>

      {/* Contact form + info */}
      <section className="relative pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
            {/* Left — Info column (2/5) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2 space-y-6"
            >
              <div
                className="rounded-3xl p-7 border border-coffee-400/25"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(91,58,41,0.45) 0%, rgba(45,26,17,0.55) 100%)",
                  backdropFilter: "blur(24px) saturate(140%)",
                  WebkitBackdropFilter: "blur(24px) saturate(140%)",
                  boxShadow:
                    "0 1px 0 rgba(255,255,255,0.06) inset, 0 30px 60px -25px rgba(0,0,0,0.4)",
                }}
              >
                <h2 className="text-2xl font-bold text-cream-50 mb-3 tracking-tight">Wir sind für Sie da.</h2>
                <p className="text-coffee-200/90 leading-relaxed text-sm mb-7">
                  Ob Fragen zu Stamped, eine Demo oder technische Unterstützung — unser Team hilft Ihnen weiter.
                </p>

                <div className="space-y-5">
                  {[
                    { label: "E-Mail", value: "hallo@stamped.de", desc: "Für allgemeine Anfragen", icon: <MailIcon /> },
                    { label: "Support", value: "support@stamped.de", desc: "Für technische Fragen", icon: <ChatIcon /> },
                    { label: "Antwortzeit", value: "< 24 Stunden", desc: "An Werktagen", icon: <ClockIcon /> },
                  ].map(({ label, value, desc, icon }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-coffee-700/60 border border-coffee-400/30 flex items-center justify-center flex-shrink-0 text-coffee-200">
                        {icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-coffee-300 text-[10px] uppercase tracking-widest mb-0.5 font-bold">{label}</div>
                        <div className="text-cream-50 font-bold text-base truncate">{value}</div>
                        <div className="text-coffee-200/70 text-xs">{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust pill */}
              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-cream-50/5 backdrop-blur-md border border-coffee-400/20">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-coffee-200 text-sm font-medium">Alle Systeme betriebsbereit</span>
              </div>
            </motion.div>

            {/* Right — Form (3/5) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-3"
            >
              {sent ? (
                <div
                  className="rounded-3xl p-12 text-center border border-coffee-400/25"
                  style={{
                    background: "linear-gradient(135deg, rgba(91,58,41,0.45) 0%, rgba(45,26,17,0.55) 100%)",
                    backdropFilter: "blur(24px) saturate(140%)",
                    WebkitBackdropFilter: "blur(24px) saturate(140%)",
                    boxShadow: "0 1px 0 rgba(255,255,255,0.06) inset, 0 30px 60px -25px rgba(0,0,0,0.4)",
                  }}
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto mb-5">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M6 14l6 6 10-10" stroke="#34D399" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="text-cream-50 text-2xl font-bold mb-2">Vielen Dank!</h3>
                  <p className="text-coffee-200/90 max-w-md mx-auto">
                    Ihre Nachricht wurde übermittelt. Wir melden uns innerhalb von 24 Stunden.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-3xl border border-coffee-400/25 p-8 md:p-10 space-y-5"
                  style={{
                    background: "linear-gradient(135deg, rgba(91,58,41,0.45) 0%, rgba(45,26,17,0.55) 100%)",
                    backdropFilter: "blur(24px) saturate(140%)",
                    WebkitBackdropFilter: "blur(24px) saturate(140%)",
                    boxShadow: "0 1px 0 rgba(255,255,255,0.06) inset, 0 30px 60px -25px rgba(0,0,0,0.4)",
                  }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field label="Vorname">
                      <input type="text" required placeholder="Max" className={inputCls} />
                    </Field>
                    <Field label="Nachname">
                      <input type="text" required placeholder="Mustermann" className={inputCls} />
                    </Field>
                  </div>
                  <Field label="E-Mail-Adresse">
                    <input type="email" required placeholder="max@cafe-beispiel.de" className={inputCls} />
                  </Field>
                  <Field label="Betreff">
                    <select className={`${inputCls} appearance-none`}>
                      <option className="text-stone-900">Allgemeine Anfrage</option>
                      <option className="text-stone-900">Demo anfragen</option>
                      <option className="text-stone-900">Technischer Support</option>
                      <option className="text-stone-900">Partnerschaft</option>
                    </select>
                  </Field>
                  <Field label="Nachricht">
                    <textarea
                      required
                      rows={5}
                      placeholder="Wie können wir Ihnen helfen?"
                      className={`${inputCls} resize-none`}
                    />
                  </Field>
                  <button
                    type="submit"
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 py-4 bg-coffee-300 hover:bg-cream-50 text-coffee-950 font-bold rounded-xl transition-all duration-300 hover:-translate-y-0.5 shadow-lg hover:shadow-2xl"
                  >
                    Nachricht senden
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}

const inputCls =
  "w-full px-4 py-3 bg-cream-50/8 border border-coffee-400/30 rounded-xl text-cream-50 text-sm placeholder:text-coffee-300/40 focus:outline-none focus:border-coffee-300 focus:ring-2 focus:ring-coffee-400/25 transition-all";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-coffee-200 text-[11px] font-bold uppercase tracking-widest mb-2">
        {label}
      </label>
      {children}
    </div>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M2 6l8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
function ChatIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="M3 4h14a1 1 0 011 1v8a1 1 0 01-1 1H8l-4 3v-3H3a1 1 0 01-1-1V5a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 6v4l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
