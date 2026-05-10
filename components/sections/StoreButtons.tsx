"use client";

import { motion } from "framer-motion";

/**
 * Premium store-install CTA, App Store + Google Play badges in brand style.
 * Drop in below a step flow / hero / closing section.
 */
export default function StoreButtons({
  eyebrow = "Bald verfügbar",
  title = "Jetzt die Stamped App installieren.",
  subtitle = "Verfügbar im App Store & bei Google Play, kostenlos herunterladen, sofort loslegen.",
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative py-24 bg-cream-50 overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[300px] bg-coffee-300/30 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-cream-50 text-coffee-800 border border-coffee-300/60 shadow-warm mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-coffee-600 animate-pulse" />
            {eyebrow}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-950 leading-[1.05] tracking-[-0.02em] mb-5">
            {title}
          </h2>
          <p className="text-coffee-800/85 text-lg leading-relaxed max-w-xl mx-auto mb-10">
            {subtitle}
          </p>
        </motion.div>

        {/* Store buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          {/* App Store */}
          <StoreButton
            store="apple"
            label="Download im"
            name="App Store"
            ariaLabel="Stamped App im Apple App Store laden"
          />
          {/* Google Play */}
          <StoreButton
            store="google"
            label="Jetzt bei"
            name="Google Play"
            ariaLabel="Stamped App bei Google Play laden"
          />
        </motion.div>

        <p className="mt-6 text-coffee-700/85 text-xs">
          Bald verfügbar, Vorab-Installation in Vorbereitung.
        </p>
      </div>
    </section>
  );
}

function StoreButton({
  store,
  label,
  name,
  ariaLabel,
}: {
  store: "apple" | "google";
  label: string;
  name: string;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className="group inline-flex items-center gap-3.5 px-6 py-3.5 bg-coffee-950 hover:bg-coffee-900 rounded-2xl btn-glow-primary hover:-translate-y-0.5 transition-all duration-300 cursor-not-allowed"
    >
      <div className="flex-shrink-0 text-cream-50">
        {store === "apple" ? <AppleIcon /> : <GooglePlayIcon />}
      </div>
      <div className="text-left leading-tight">
        <div className="text-cream-50/70 text-[10px] font-medium tracking-wide uppercase">
          {label}
        </div>
        <div className="text-cream-50 text-base font-bold tracking-tight">
          {name}
        </div>
      </div>
    </button>
  );
}

function AppleIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M22.4 16.9c0-3.5 2.9-5.2 3-5.3-1.6-2.4-4.2-2.7-5.1-2.7-2.1-.2-4.2 1.3-5.3 1.3s-2.8-1.2-4.6-1.2c-2.4 0-4.6 1.4-5.8 3.5-2.5 4.3-.6 10.7 1.8 14.2 1.2 1.7 2.6 3.6 4.4 3.5 1.8-.1 2.5-1.1 4.6-1.1s2.7 1.1 4.6 1.1c1.9 0 3.1-1.7 4.3-3.5 1.4-2 1.9-3.9 2-4-.1 0-3.9-1.5-3.9-5.8zM19 6.7c1-1.2 1.6-2.8 1.5-4.5-1.4.1-3.1 1-4.1 2.1-.9 1-1.7 2.7-1.5 4.3 1.6.1 3.1-.8 4.1-2z" />
    </svg>
  );
}

function GooglePlayIcon() {
  return (
    <svg width="26" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5 3.5c-.3.3-.5.8-.5 1.4v22.2c0 .6.2 1.1.5 1.4l11.8-12.5L5 3.5z" fill="#FBF4E8" />
      <path d="M21.4 19.5l-3.6-3.5 3.6-3.5 4.3 2.5c1.3.7 1.3 2.6 0 3.4l-4.3 1.1z" fill="#FBF4E8" />
      <path d="M5 28.5c.5.5 1.4.6 2.3.1l14.1-8.1-3.6-3.5L5 28.5z" fill="#FBF4E8" opacity="0.85" />
      <path d="M5 3.5l12.8 12.5 3.6-3.5L7.3 3.4c-.5-.3-.9-.4-1.3-.4-.4 0-.7.2-1 .5z" fill="#FBF4E8" opacity="0.7" />
    </svg>
  );
}
