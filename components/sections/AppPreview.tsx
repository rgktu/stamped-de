"use client";

import { motion } from "framer-motion";
import { PhoneFrame } from "@/components/PhoneFrame";
import {
  EntdeckenDashboardScreen,
  QRCodeSheetScreen,
} from "@/app/kunden/CustomerOnboardingScreens";

/* ──────────────────────────────────────────────────────────
   Login / Sign-up screen, left phone (large, readable)
   ────────────────────────────────────────────────────────── */
function LoginScreen() {
  return (
    <div className="absolute inset-0 top-[58px] flex flex-col bg-stone-100/60">
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-4 pt-3">
        {/* App icon */}
        <div className="w-20 h-20 rounded-[22px] bg-gradient-to-br from-coffee-700 to-coffee-950 flex items-center justify-center mb-5 shadow-xl shadow-coffee-900/30">
          <div className="w-11 h-9 bg-stone-100 rounded-lg flex items-center justify-center">
            <div className="grid grid-cols-3 gap-0.5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full border border-coffee-700 flex items-center justify-center">
                  {i < 5 && <div className="w-0.5 h-0.5 bg-coffee-700 rounded-full" />}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mb-6">
          <div className="text-[22px] font-extrabold text-stone-900 leading-tight mb-2">
            Sammle Stempel,<br />erhalte Rabatte
          </div>
          <p className="text-[12px] text-stone-500 leading-relaxed">
            Deine digitale Stempelkarte für lokale Lieblingsorte.
          </p>
        </div>

        <div className="w-full space-y-3">
          {/* Email field */}
          <div className="bg-white rounded-2xl px-4 py-3 border border-stone-100 shadow-sm">
            <div className="text-[9px] text-stone-400 font-bold uppercase tracking-widest mb-0.5">E-Mail</div>
            <div className="text-[13px] text-stone-400">name@beispiel.de</div>
          </div>
          {/* Password field */}
          <div className="bg-white rounded-2xl px-4 py-3 border border-stone-100 shadow-sm">
            <div className="text-[9px] text-stone-400 font-bold uppercase tracking-widest mb-0.5">Passwort</div>
            <div className="text-[13px] text-stone-400 tracking-widest">••••••••</div>
          </div>

          {/* Primary CTA */}
          <div className="w-full bg-coffee-800 rounded-full py-3.5 flex items-center justify-center gap-2 mt-4 shadow-lg shadow-coffee-900/20">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 3h12v9a1 1 0 01-1 1H2a1 1 0 01-1-1V3zM1 3l6 5 6-5" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-white text-[13px] font-bold">Mit E-Mail registrieren</span>
          </div>

          <div className="flex items-center gap-2 py-2">
            <div className="flex-1 h-px bg-stone-200" />
            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Oder</span>
            <div className="flex-1 h-px bg-stone-200" />
          </div>

          <div className="text-center">
            <span className="text-[12px] text-stone-500">Schon ein Konto? </span>
            <span className="text-[12px] text-coffee-800 font-black">Login</span>
          </div>
        </div>
      </div>

      <div className="pb-4 text-center px-5">
        <p className="text-[8.5px] text-stone-400 leading-snug">Durch die Registrierung stimmst du unseren AGB zu.</p>
      </div>
    </div>
  );
}

export default function AppPreview() {
  return (
    <section className="relative py-28 bg-cream-50 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(91,58,41,1) 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-coffee-200/40 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Die App
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-950 tracking-tight leading-tight">
            Schön. Einfach. Bereit.
          </h2>
          <p className="mt-5 text-coffee-800/85 text-lg max-w-xl mx-auto leading-relaxed">
            Entwickelt für den Gastronomiealltag, für Betreiber und Gäste gleichermaßen.
          </p>
        </motion.div>

        {/* Phone trio: Login (left, smaller), Dashboard (center, hero), QR (right, smaller) */}
        <div className="relative flex justify-center items-center gap-6 lg:gap-10 min-h-[520px] mb-14">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-40 bg-coffee-300/30 blur-3xl rounded-full" />

          {/* LEFT, Login / Sign-up */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: -6 }}
            whileInView={{ opacity: 1, y: 0, rotate: -6 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            className="hidden md:block relative origin-bottom"
            style={{ marginRight: "-12px", marginTop: "72px" }}
          >
            <PhoneFrame time="19:00" size="sm">
              <LoginScreen />
            </PhoneFrame>
          </motion.div>

          {/* CENTER, Dashboard (Entdecken) */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.95, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            className="relative z-10"
          >
            <PhoneFrame time="19:01" size="lg">
              <EntdeckenDashboardScreen large />
            </PhoneFrame>
          </motion.div>

          {/* RIGHT, QR Code */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: 6 }}
            whileInView={{ opacity: 1, y: 0, rotate: 6 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            className="hidden md:block relative origin-bottom"
            style={{ marginLeft: "-12px", marginTop: "72px" }}
          >
            <PhoneFrame time="19:01" size="sm">
              <QRCodeSheetScreen />
            </PhoneFrame>
          </motion.div>
        </div>

        {/* Feature tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {["Login & Sign-up", "Dashboard", "QR-Code", "Stempel & Belohnungen", "Push-Mitteilungen"].map((label) => (
            <span key={label} className="px-4 py-1.5 rounded-full text-xs font-medium text-coffee-700 border border-coffee-300/60 bg-cream-50 shadow-sm">
              {label}
            </span>
          ))}
        </motion.div>

        {/* App store */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          {[
            { store: "App Store", sub: "Bald verfügbar im" },
            { store: "Google Play", sub: "Bald verfügbar bei" },
          ].map(({ store, sub }) => (
            <div
              key={store}
              className="flex items-center gap-4 px-7 py-4 bg-cream-50 border border-coffee-200/70 rounded-2xl cursor-not-allowed select-none shadow-warm hover:shadow-warm-lg transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-coffee-100 border border-coffee-200/80 flex items-center justify-center">
                <div className="w-5 h-5 rounded-full border-2 border-coffee-700/60" />
              </div>
              <div>
                <div className="text-coffee-700/85 text-xs mb-0.5">{sub}</div>
                <div className="text-coffee-950 font-semibold">{store}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
