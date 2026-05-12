"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { contactFaqs } from "@/lib/contact-faqs";

export default function KontaktContent() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData(e.currentTarget);
    const payload = {
      firstName: String(form.get("firstName") || ""),
      lastName: String(form.get("lastName") || ""),
      email: String(form.get("email") || ""),
      subject: String(form.get("subject") || ""),
      message: String(form.get("message") || ""),
      privacyAccepted: form.get("privacyAccepted") === "on",
      website: String(form.get("website") || ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Die Nachricht konnte nicht gesendet werden.");
      }

      setSent(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Die Nachricht konnte nicht gesendet werden.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F7F1E8]">
      {/* Soft dotted background */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(139,94,60,0.12) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      {/* Subtle warm glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#E7D3BE]/40 blur-[140px] rounded-full pointer-events-none" />

      {/* Hero */}
      <section className="relative pt-32 pb-14 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] font-bold text-[#8B5E3C] mb-6">
            Kontakt
          </span>

          <h1 className="text-[3.5rem] md:text-[5rem] leading-[0.95] tracking-[-0.04em] font-bold text-[#1E120B] max-w-5xl mx-auto">
            Schreiben Sie uns.
          </h1>

          <p className="mt-7 text-[#6E5645] text-lg leading-relaxed max-w-2xl mx-auto">
            Wir antworten innerhalb von 24 Stunden. Schnell, persönlich und
            unkompliziert.
          </p>
        </motion.div>
      </section>

      {/* Content */}
      <section className="relative pb-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-2 space-y-5"
            >
              <div className="rounded-[30px] border border-[#E5D5C4] bg-[#FCF8F3] p-8 shadow-[0_10px_40px_rgba(120,80,40,0.05)]">
                <h2 className="text-2xl font-bold text-[#1E120B] mb-3">
                  Wir sind für Sie da.
                </h2>

                <p className="text-[#6E5645] leading-relaxed text-sm mb-8">
                  Ob Fragen zu Stamped, eine Demo oder technische Unterstützung
                  – unser Team hilft Ihnen gerne weiter.
                </p>

                <div className="space-y-6">
                  {[
                    {
                      label: "E-Mail",
                      value: "info@stampedapp.de",
                      desc: "Für allgemeine Anfragen",
                      icon: <MailIcon />,
                    },
                    {
                      label: "Support",
                      value: "support@stampedapp.de",
                      desc: "Für technische Fragen",
                      icon: <ChatIcon />,
                    },
                    {
                      label: "Partner",
                      value: "partner@stampedapp.de",
                      desc: "Für Partnerschaften",
                      icon: <PartnerIcon />,
                    },
                    {
                      label: "Antwortzeit",
                      value: "< 24 Stunden",
                      desc: "An Werktagen",
                      icon: <ClockIcon />,
                    },
                  ].map(({ label, value, desc, icon }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#F2E4D4] border border-[#E3D0BC] flex items-center justify-center text-[#7A5236] flex-shrink-0">
                        {icon}
                      </div>

                      <div>
                        <div className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#A47B59] mb-1">
                          {label}
                        </div>

                        <div className="text-[#1E120B] font-semibold text-base">
                          {value}
                        </div>

                        <div className="text-[#7A6657] text-sm mt-0.5">
                          {desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center gap-3 px-5 py-4 rounded-2xl border border-[#E5D5C4] bg-[#FCF8F3] shadow-[0_10px_30px_rgba(120,80,40,0.04)]">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />

                <span className="text-[#5F4A3B] text-sm font-medium">
                  Alle Systeme betriebsbereit
                </span>
              </div>
            </motion.div>

            {/* Right Form */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-3"
            >
              {sent ? (
                <div className="rounded-[32px] border border-[#E5D5C4] bg-[#FCF8F3] p-14 text-center shadow-[0_10px_40px_rgba(120,80,40,0.05)]">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center mx-auto mb-6">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 28 28"
                      fill="none"
                    >
                      <path
                        d="M6 14l6 6 10-10"
                        stroke="#10B981"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <h3 className="text-3xl font-bold text-[#1E120B] mb-3">
                    Vielen Dank!
                  </h3>

                  <p className="text-[#6E5645] max-w-md mx-auto leading-relaxed">
                    Ihre Nachricht wurde erfolgreich übermittelt. Wir melden uns
                    innerhalb von 24 Stunden bei Ihnen.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-[32px] border border-[#E5D5C4] bg-[#FCF8F3] p-8 md:p-10 space-y-5 shadow-[0_10px_40px_rgba(120,80,40,0.05)]"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field label="Vorname">
                      <input
                        name="firstName"
                        type="text"
                        required
                        placeholder="Max"
                        className={inputCls}
                      />
                    </Field>

                    <Field label="Nachname">
                      <input
                        name="lastName"
                        type="text"
                        required
                        placeholder="Mustermann"
                        className={inputCls}
                      />
                    </Field>
                  </div>

                  <Field label="E-Mail-Adresse">
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="max@cafe-beispiel.de"
                      className={inputCls}
                    />
                  </Field>

                  <Field label="Betreff">
                    <select name="subject" required className={`${inputCls} appearance-none`}>
                      <option>Allgemeine Anfrage</option>
                      <option>Technischer Support</option>
                      <option>Partnerschaft</option>
                    </select>
                  </Field>

                  <Field label="Nachricht">
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Wie können wir Ihnen helfen?"
                      className={`${inputCls} resize-none`}
                    />
                  </Field>

                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <label className="flex items-start gap-3 rounded-2xl border border-[#E5D5C4] bg-[#FFFDFB] px-4 py-4 text-sm leading-relaxed text-[#6E5645]">
                    <input
                      type="checkbox"
                      name="privacyAccepted"
                      required
                      className="mt-1 h-4 w-4 rounded border-[#C69B78] accent-[#9A6B47]"
                    />
                    <span>
                      Ich habe die{" "}
                      <a href="/datenschutz" className="font-semibold text-[#7A5236] underline">
                        Datenschutzerklärung
                      </a>{" "}
                      gelesen und bin damit einverstanden, dass Stamped meine
                      Angaben zur Bearbeitung der Anfrage verarbeitet.
                    </span>
                  </label>

                  {error && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#9A6B47] hover:bg-[#845739] text-white font-semibold transition-all duration-300 hover:-translate-y-0.5 shadow-lg disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                  >
                    {loading ? "Wird gesendet..." : "Nachricht senden"}

                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M3 8h10M9 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative px-6 pb-28">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] font-bold text-[#8B5E3C] mb-4">
              FAQ
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.03em] text-[#1E120B]">
              Fragen zur Kontaktaufnahme.
            </h2>
            <p className="mt-4 text-[#6E5645] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              Alles Wichtige zu Antwortzeit, Demo-Anfrage und den passenden
              Ansprechpartnern bei Stamped.
            </p>
          </div>

          <div className="space-y-4">
            {contactFaqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-3xl border border-[#E5D5C4] bg-[#FCF8F3] p-6 shadow-[0_10px_30px_rgba(120,80,40,0.04)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-bold text-[#1E120B]">
                  {faq.question}
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2E4D4] text-[#7A5236] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-[#6E5645] leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const inputCls =
  "w-full px-4 py-3 rounded-2xl border border-[#E4D4C4] bg-[#FFFDFB] text-[#1E120B] placeholder:text-[#B3947A] text-sm focus:outline-none focus:ring-2 focus:ring-[#C69B78]/20 focus:border-[#C69B78] transition-all";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-[0.22em] font-bold text-[#8B6B54] mb-2">
        {label}
      </label>

      {children}
    </div>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <rect
        x="2"
        y="4"
        width="16"
        height="12"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M2 6l8 6 8-6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path
        d="M3 4h14a1 1 0 011 1v8a1 1 0 01-1 1H8l-4 3v-3H3a1 1 0 01-1-1V5a1 1 0 011-1z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <circle
        cx="10"
        cy="10"
        r="7.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M10 6v4l3 2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PartnerIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path
        d="M6.5 11a3 3 0 100-6 3 3 0 000 6zM13.5 11a3 3 0 100-6 3 3 0 000 6z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M2.5 16c.8-2 2.6-3 4-3s3.2 1 4 3M9.5 16c.8-2 2.6-3 4-3s3.2 1 4 3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
