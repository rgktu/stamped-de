"use client";

import { motion } from "framer-motion";
import { PhoneFrame } from "@/components/PhoneFrame";

const benefits = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2a8 8 0 100 16A8 8 0 0010 2zm3.707 6.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L9 11.586l3.293-3.293a1 1 0 011.414 0z" fill="currentColor" />
      </svg>
    ),
    title: "Immer dabei — auf dem Smartphone",
    desc: "Kunden haben ihre Stempelkarte immer dabei. Kein Vergessen, kein Verlieren.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="3" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 3v2M10 15v2M3 10h2M15 10h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "QR-Code in Sekunden",
    desc: "Einfach scannen — fertig. Kein Setup, kein Schulungsaufwand.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M15 17H5a2 2 0 01-2-2V7a2 2 0 012-2h1V4a1 1 0 012 0v1h4V4a1 1 0 012 0v1h1a2 2 0 012 2v8a2 2 0 01-2 2zM5 9h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Automatische Push-Benachrichtigungen",
    desc: "Erinnern Sie Kunden automatisch, wenn ein Stempel fehlt oder eine Belohnung wartet.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M18 20V10M12 20V4M6 20v-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Echtzeit-Analysen",
    desc: "Sehen Sie genau, welche Kunden am treuesten sind und was am besten funktioniert.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M17 20H3a2 2 0 01-2-2V8l9-5 9 5v10a2 2 0 01-2 2zM9 20V12h2v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Mehrere Standorte",
    desc: "Verwalten Sie all Ihre Gastronomiebetriebe zentral von einem Dashboard.",
  },
];

/* ──────────────────────────────────────────────────────────
   Stamp badge — scalloped rosette with checkmark, 1:1 with reference
   12 small white circles around a center white circle create the
   scallop edge; brown (coffee-700) checkmark sits in the middle.
   ────────────────────────────────────────────────────────── */
function StampBadge({ size = 18 }: { size?: number }) {
  const bumps = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * 30) * Math.PI / 180;
    const cx = 12 + 9 * Math.cos(angle);
    const cy = 12 + 9 * Math.sin(angle);
    return {
      cx: cx.toFixed(4),
      cy: cy.toFixed(4),
    };
  });
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {bumps.map((b, i) => (
        <circle key={i} cx={b.cx} cy={b.cy} r="2.5" fill="white" />
      ))}
      <circle cx="12" cy="12" r="8.5" fill="white" />
      <path
        d="M8 12.2l2.6 2.6L16.2 9.4"
        stroke="#7A5238"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/* ──────────────────────────────────────────────────────────
   Café Central detail screen — full content from reference 1:1
   ────────────────────────────────────────────────────────── */
function CafeCentralDetailScreen() {
  return (
    <div className="absolute inset-0 top-[50px] flex flex-col bg-white overflow-hidden">
      {/* Header */}
      <div className="px-5 flex items-center relative h-8 flex-shrink-0">
        <svg width="20" height="20" viewBox="0 0 22 22" fill="none" className="text-stone-900">
          <path d="M14 5l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="absolute left-0 right-0 text-center text-[13px] font-bold text-stone-900 pointer-events-none">
          Café Central
        </div>
      </div>

      {/* Banner */}
      <div className="mx-3 mt-1.5 h-[88px] rounded-2xl overflow-hidden relative shadow-sm flex-shrink-0">
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #6B4423 0%, #8B5A2B 50%, #A86F35 100%)" }}>
          <svg viewBox="0 0 200 120" className="absolute inset-0 w-full h-full opacity-95" preserveAspectRatio="xMidYMid slice">
            <circle cx="120" cy="60" r="55" fill="#3D2114" />
            <circle cx="120" cy="60" r="46" fill="#5B3A29" />
            <circle cx="120" cy="60" r="38" fill="#8B5A2B" />
            <circle cx="120" cy="60" r="30" fill="#D4A373" />
            <ellipse cx="108" cy="50" rx="6" ry="8" fill="#FBF4E8" opacity="0.5" />
            <path d="M158 60 Q 176 60, 176 75 Q 176 90, 158 90" stroke="#3D2114" strokeWidth="5" fill="none" />
          </svg>
        </div>

        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white shadow flex items-center justify-center">
          <svg width="11" height="11" viewBox="0 0 10 10" fill="#ef4444">
            <path d="M5 1.5C3.5 0 1 1 1 3.2c0 2.3 4 5 4 5s4-2.7 4-5C9 1 6.5 0 5 1.5z" />
          </svg>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-2">
          <div className="flex gap-1 mb-0.5">
            <span className="bg-coffee-700 text-white text-[7px] font-bold px-1.5 py-[2px] rounded uppercase tracking-wider">Café</span>
            <span className="bg-white text-stone-700 text-[7px] font-bold px-1.5 py-[2px] rounded uppercase tracking-wider">Neu</span>
          </div>
          <div className="text-white text-[10.5px] font-bold drop-shadow-md">Coffee Shop · 1.2 km</div>
        </div>
      </div>

      {/* Title */}
      <div className="px-4 mt-2 text-center flex-shrink-0">
        <h2 className="text-[13px] font-extrabold text-stone-900 leading-tight">
          Noch 2 Stempel bis zur Belohnung
        </h2>
        <p className="text-[9px] text-stone-400 mt-0.5">Sammle 5 Stempel</p>
      </div>

      {/* Progress */}
      <div className="px-4 mt-2 flex-shrink-0">
        <div className="h-1.5 bg-stone-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="h-full bg-coffee-700 rounded-full"
          />
        </div>
        <div className="flex justify-between text-[8px] mt-0.5">
          <span className="text-stone-700 font-bold">3 von 5 Stempeln</span>
          <span className="text-coffee-700 font-bold">60%</span>
        </div>
      </div>

      {/* Stamp circles — 5, scalloped rosette badges 1:1 with reference */}
      <div className="mx-3 mt-2 bg-white rounded-2xl shadow-sm border border-stone-100 py-2.5 px-3 flex-shrink-0">
        <div className="grid grid-cols-5 gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className={`aspect-square rounded-full flex items-center justify-center ${
                i < 3 ? "bg-coffee-700" : "border-2 border-dashed border-stone-300"
              }`}
            >
              {i < 3 ? (
                <StampBadge size={22} />
              ) : (
                <span className="text-[10px] text-stone-400 font-bold">{i + 1}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Reward */}
      <div className="mx-3 mt-2 bg-emerald-50 rounded-xl px-2.5 py-2 flex items-center gap-2 flex-shrink-0">
        <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
          <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
            <rect x="2" y="6" width="10" height="6" rx="0.6" stroke="#10B981" strokeWidth="1.2" />
            <path d="M7 6v6M2 8.5h10" stroke="#10B981" strokeWidth="1.2" />
            <path d="M5 6c-1.5-1-2-3 0-3s2 1.5 2 3M9 6c1.5-1 2-3 0-3s-2 1.5-2 3" stroke="#10B981" strokeWidth="1.2" fill="none" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <div className="text-[10.5px] font-bold text-stone-900 leading-tight">Nächste Belohnung</div>
          <div className="text-[8.5px] text-stone-500">1x gratis Cappuccino</div>
        </div>
      </div>

      {/* Aktuelle Angebote — full card */}
      <div className="px-3 mt-2.5 flex-shrink-0">
        <div className="text-[11px] font-extrabold text-stone-900 mb-1">Aktuelle Angebote</div>
        <div className="bg-stone-50 rounded-xl p-2 flex items-start gap-2">
          <div className="w-7 h-7 rounded-full bg-coffee-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
              <path d="M2 2h4l6 6-4 4-6-6V2z" fill="#7A5238" />
              <circle cx="4.5" cy="4.5" r="0.7" fill="white" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-1.5 mb-0.5">
              <div className="text-[10px] font-bold text-stone-900">Gratis Topping</div>
              <span className="text-[7px] bg-coffee-100 text-coffee-700 font-bold px-1.5 py-[1px] rounded-full flex-shrink-0">Gratis</span>
            </div>
            <p className="text-[8px] text-stone-500 leading-snug">
              Heute bekommst du ein kostenloses Topping auf deinen Kaffee.
            </p>
            <div className="text-[8px] text-stone-400 font-semibold mt-0.5">Aktiv</div>
          </div>
        </div>
      </div>

      {/* Adresse + Apple Maps button */}
      <div className="px-3 mt-2 flex-shrink-0">
        <div className="bg-stone-50 rounded-xl p-2.5">
          <div className="flex items-start gap-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-stone-100 flex items-center justify-center flex-shrink-0">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                <path d="M6 1c-2 0-3.5 1.5-3.5 3.5 0 2.5 3.5 6 3.5 6s3.5-3.5 3.5-6C9.5 2.5 8 1 6 1z" stroke="#7A5238" strokeWidth="1.2" />
                <circle cx="6" cy="4.5" r="1.2" fill="#7A5238" />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="text-[10.5px] font-bold text-stone-900 leading-tight">Adresse</div>
              <div className="text-[8.5px] text-stone-500 leading-tight mt-0.5">Hohenzollernring 38, 50672 Köln</div>
            </div>
          </div>
          <div className="bg-coffee-700 rounded-full py-1.5 flex items-center justify-center gap-1.5">
            <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
              <path d="M5 1L1 3v10l4-2 4 2 4-2V1l-4 2-4-2z" stroke="white" strokeWidth="1.1" strokeLinejoin="round" fill="none" />
              <path d="M5 1v10M9 3v10" stroke="white" strokeWidth="1.1" />
            </svg>
            <span className="text-white text-[10px] font-bold">In Apple Maps öffnen</span>
          </div>
        </div>
      </div>

      <div className="flex-1" />

      {/* Bottom nav */}
      <div className="relative h-11 bg-white border-t border-stone-100 flex-shrink-0">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-coffee-700 flex items-center justify-center shadow-lg z-10">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <rect x="2" y="2" width="4" height="4" rx="1" stroke="white" strokeWidth="1.2" />
            <rect x="10" y="2" width="4" height="4" rx="1" stroke="white" strokeWidth="1.2" />
            <rect x="2" y="10" width="4" height="4" rx="1" stroke="white" strokeWidth="1.2" />
            <rect x="11" y="11" width="2.5" height="2.5" fill="white" />
          </svg>
        </div>
        <div className="grid grid-cols-4 h-full pt-1">
          {[
            { label: "Entdecken", active: true },
            { label: "Stempel", active: false, padR: true },
            { label: "Mitteilungen", active: false, padL: true },
            { label: "Profil", active: false },
          ].map((item) => (
            <div
              key={item.label}
              className={`flex flex-col items-center justify-center gap-0.5 ${item.padR ? "pr-4" : item.padL ? "pl-4" : ""}`}
            >
              <div className={`w-3 h-3 rounded-[2px] ${item.active ? "bg-coffee-700" : "bg-stone-300"}`} />
              <span className={`text-[6.5px] ${item.active ? "text-coffee-700 font-bold" : "text-stone-400"}`}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Solution() {
  return (
    <section className="relative py-28 bg-cream-50 overflow-hidden">
      <div className="absolute -top-32 right-0 w-[480px] h-[480px] bg-coffee-200/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-[420px] h-[420px] bg-coffee-300/25 rounded-full blur-[120px] pointer-events-none" />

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
              Die Lösung
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-950 leading-tight tracking-tight mb-6">
              Digitale Kundenbindung,
              <br />
              <span className="gradient-text">die wirklich funktioniert.</span>
            </h2>
            <p className="text-coffee-800/85 text-lg leading-relaxed mb-10 max-w-lg">
              Stamped gibt Ihnen ein komplettes System zur Kundenbindung — in einer einfachen App. Keine Hardware. Keine Installationen. Sofort einsatzbereit.
            </p>

            <div className="space-y-5">
              {benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-coffee-100 border border-coffee-200/80 flex items-center justify-center text-coffee-700 mt-0.5">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="text-coffee-950 font-semibold text-sm mb-1">{benefit.title}</h3>
                    <p className="text-coffee-800/80 text-sm leading-relaxed">{benefit.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Phone with Café Central detail screen */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            className="relative flex justify-center"
          >
            {/* Layered warm glow effects */}
            <div className="absolute inset-0 -m-16 bg-coffee-300/30 rounded-[100px] blur-3xl animate-pulse-glow pointer-events-none" />
            <div className="absolute inset-0 -m-8 bg-coffee-400/20 rounded-[80px] blur-2xl pointer-events-none" />
            <div
              className="absolute inset-0 -m-20 rounded-full blur-3xl opacity-40 pointer-events-none"
              style={{
                background: "conic-gradient(from 0deg, rgba(156,107,69,0.0), rgba(212,163,115,0.4), rgba(156,107,69,0.0), rgba(232,210,184,0.3), rgba(156,107,69,0.0))",
              }}
            />

            {/* Phone */}
            <div className="relative">
              <PhoneFrame time="19:36">
                <CafeCentralDetailScreen />
              </PhoneFrame>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
