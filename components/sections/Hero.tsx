"use client";

import Link from "next/link";
import { motion } from "framer-motion";

// Cards confined to right portion (45–95%) so they fall behind/around the phone, never over text.
const fallingCards = [
  { id: 1, left: "47%", delay: "-2s",    duration: "22s", rxStart: "20deg",  rxEnd: "-12deg", ryStart: "-18deg", ryEnd: "16deg",  rzStart: "-14deg", rzEnd: "8deg",   driftX: "40px",  scale: 0.86, blur: 1, opacity: 0.65 },
  { id: 2, left: "55%", delay: "-9s",    duration: "26s", rxStart: "12deg",  rxEnd: "-8deg",  ryStart: "16deg",  ryEnd: "-12deg", rzStart: "10deg",  rzEnd: "-6deg",  driftX: "-30px", scale: 0.72, blur: 3, opacity: 0.40 },
  { id: 3, left: "63%", delay: "-15s",   duration: "24s", rxStart: "-10deg", rxEnd: "14deg",  ryStart: "-12deg", ryEnd: "10deg",  rzStart: "-6deg",  rzEnd: "12deg",  driftX: "20px",  scale: 0.94, blur: 0, opacity: 0.85 },
  { id: 4, left: "72%", delay: "-5s",    duration: "28s", rxStart: "22deg",  rxEnd: "-14deg", ryStart: "-22deg", ryEnd: "18deg",  rzStart: "18deg",  rzEnd: "-10deg", driftX: "-50px", scale: 0.66, blur: 4, opacity: 0.35 },
  { id: 5, left: "80%", delay: "-19s",   duration: "21s", rxStart: "-16deg", rxEnd: "10deg",  ryStart: "14deg",  ryEnd: "-16deg", rzStart: "-12deg", rzEnd: "6deg",   driftX: "30px",  scale: 0.90, blur: 0, opacity: 0.80 },
  { id: 6, left: "88%", delay: "-12s",   duration: "25s", rxStart: "10deg",  rxEnd: "-12deg", ryStart: "-14deg", ryEnd: "20deg",  rzStart: "8deg",   rzEnd: "-14deg", driftX: "-40px", scale: 0.78, blur: 2, opacity: 0.55 },
  { id: 7, left: "92%", delay: "-7s",    duration: "23s", rxStart: "18deg",  rxEnd: "-10deg", ryStart: "20deg",  ryEnd: "-14deg", rzStart: "-16deg", rzEnd: "10deg",  driftX: "-20px", scale: 0.74, blur: 2, opacity: 0.50 },
];

const stampsFilled = [3, 5, 2, 6, 1, 4, 3];

function PaperStampCard3D({ filled = 3 }: { filled: number }) {
  return (
    <div
      className="w-44 rounded-2xl p-3.5"
      style={{
        background: "linear-gradient(135deg, #FFFDF9 0%, #FBF4E8 60%, #F2E4D2 100%)",
        boxShadow:
          "0 1px 0 rgba(255,255,255,0.95) inset, 0 -2px 4px rgba(91,58,41,0.05) inset, 0 18px 40px -12px rgba(91,58,41,0.35), 0 6px 14px -4px rgba(91,58,41,0.20)",
        border: "1px solid rgba(122, 82, 56, 0.15)",
      }}
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-lg bg-coffee-700 flex items-center justify-center shadow-sm">
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
            <circle cx="6" cy="6" r="4.5" stroke="#FBF4E8" strokeWidth="1" />
            <circle cx="6" cy="6" r="1.5" fill="#FBF4E8" />
          </svg>
        </div>
        <div>
          <div className="text-[6.5px] text-coffee-600/60 leading-none uppercase tracking-[0.15em]">Stempelkarte</div>
          <div className="text-[9px] font-bold text-coffee-900 leading-none mt-0.5">Café Muster</div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1.5 mb-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className={`aspect-square rounded-full flex items-center justify-center ${
              i < filled
                ? "bg-coffee-700 shadow-[0_2px_4px_rgba(91,58,41,0.3)]"
                : "border-[1.5px] border-coffee-300/70"
            }`}
          >
            {i < filled && (
              <svg width="7" height="7" viewBox="0 0 7 7" fill="none">
                <path d="M1.5 3.5l1.5 1.5 2.5-2.5" stroke="#FBF4E8" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
        ))}
      </div>
      <div className="h-px bg-coffee-200/80 mb-2" />
      <div className="text-[6.5px] text-coffee-600/60 leading-none uppercase tracking-[0.1em]">Belohnung bei 6 Stempeln</div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 1200px 800px at 30% 20%, #FFFBF5 0%, #FBF4E8 35%, #F4E9D6 70%, #ECDCC0 100%)",
      }}
    >
      {/* Subtle dotted texture */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(91,58,41,1) 1px, transparent 0)`,
          backgroundSize: "26px 26px",
        }}
      />

      {/* Warm radial glow */}
      <div className="absolute top-1/3 left-1/4 w-[700px] h-[500px] bg-coffee-300/30 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[400px] bg-coffee-200/40 rounded-full blur-[120px] pointer-events-none" />

      {/* Falling 3D stamp cards */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ perspective: "1400px" }}>
        {fallingCards.map((card, idx) => (
          <div
            key={card.id}
            className="absolute top-0 animate-card-fall-3d"
            style={{
              left: card.left,
              filter: card.blur > 0 ? `blur(${card.blur}px)` : undefined,
              "--rx-start": card.rxStart,
              "--rx-end": card.rxEnd,
              "--ry-start": card.ryStart,
              "--ry-end": card.ryEnd,
              "--rz-start": card.rzStart,
              "--rz-end": card.rzEnd,
              "--drift-x": card.driftX,
              "--card-scale": card.scale,
              "--card-opacity": card.opacity,
              "--fall-duration": card.duration,
              "--fall-delay": card.delay,
            } as React.CSSProperties}
          >
            <PaperStampCard3D filled={stampsFilled[idx % stampsFilled.length]} />
          </div>
        ))}
      </div>

      {/* Soft vignette so cards subtly fade at top/bottom of section */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(251,244,232,0.65) 0%, rgba(251,244,232,0.0) 18%, rgba(251,244,232,0.0) 80%, rgba(251,244,232,0.55) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* ── Left: Text ── */}
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-cream-50/90 text-coffee-800 border border-coffee-300/60 backdrop-blur-sm shadow-warm mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-coffee-600 animate-pulse" />
                Die digitale Stempelkarte für Gastronomie
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
              className="text-[3.4rem] md:text-7xl lg:text-[5.5rem] font-bold text-coffee-950 leading-[1.02] tracking-[-0.02em] mb-6"
            >
              Weniger Papier.
              <br />
              <span className="gradient-text">Mehr Zukunft.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="text-lg md:text-xl text-coffee-800/85 max-w-lg mb-10 leading-relaxed"
            >
              Stamped ersetzt altmodische Stempelkarten durch ein modernes digitales Kundenbindungssystem — speziell für die Gastronomie.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.38 }}
              className="flex flex-col sm:flex-row gap-3 mb-8"
            >
              <Link
                href="/stamped-app"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-coffee-900 hover:bg-coffee-950 text-cream-50 font-semibold rounded-xl btn-glow-primary hover:-translate-y-0.5"
              >
                Jetzt starten
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link
                href="#testkunde"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-coffee-900 hover:text-coffee-950 bg-cream-50 hover:bg-cream-100 border border-coffee-400/60 hover:border-coffee-600/70 rounded-xl transition-all duration-200 backdrop-blur-sm font-semibold shadow-warm hover:shadow-warm-lg hover:-translate-y-0.5"
              >
                Testkunde werden
              </Link>
            </motion.div>

            {/* Test partner counter pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mb-10"
            >
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-cream-50/95 backdrop-blur-md rounded-full border border-coffee-300/60 shadow-warm">
                <div className="flex -space-x-2">
                  {["#7A5238", "#9C6B45", "#5B3A29"].map((color, i) => (
                    <div
                      key={i}
                      className="w-7 h-7 rounded-full border-2 border-cream-50 flex items-center justify-center text-cream-50 text-[10px] font-bold shadow-sm"
                      style={{ background: color }}
                    >
                      {["A", "M", "T"][i]}
                    </div>
                  ))}
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-coffee-950 font-bold text-base animate-count-pulse inline-block">0</span>
                  <span className="text-coffee-800 text-sm font-semibold">Testpartner dabei</span>
                </div>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex flex-wrap gap-3"
            >
              <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-cream-50/80 border border-coffee-300/50 cursor-not-allowed backdrop-blur-sm shadow-warm">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                  <path d="M14.5 10.5c0-2.5 2-3.5 2-3.5s-1-2.5-3.5-2.5c-1 0-2 .5-2.5.5-.6 0-1.5-.5-2.5-.5C5.5 4.5 3.5 7 3.5 9.5s1 5 2.5 7c.5.7 1.5 1.5 2.5 1.5s1.5-.5 2.5-.5 1.5.5 2.5.5c1 0 2-1 2.5-1.7M13 3.5c.5-.6 1-1.5.8-2.5-.9.1-2 .7-2.5 1.3-.5.5-.9 1.4-.8 2.2 1 .1 1.9-.4 2.5-1z" fill="#3D2718" />
                </svg>
                <div>
                  <div className="text-coffee-700 text-[10px] font-semibold leading-none mb-0.5">Bald verfügbar im</div>
                  <div className="text-coffee-950 text-sm font-bold leading-none">App Store</div>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-cream-50/80 border border-coffee-300/50 cursor-not-allowed backdrop-blur-sm shadow-warm">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                  <path d="M3.5 3.5L10 10l-6.5 6.5M3.5 3.5l13 4-4 4-9-8zM3.5 16.5l13-4" stroke="#3D2718" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <div className="text-coffee-700 text-[10px] font-semibold leading-none mb-0.5">Bald verfügbar bei</div>
                  <div className="text-coffee-950 text-sm font-bold leading-none">Google Play</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── Right: Phone mockup ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            className="hidden lg:flex items-center justify-center relative"
          >
            {/* Warm glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-96 h-96 bg-coffee-400/30 rounded-full blur-[80px]" />
            </div>

            <div className="relative animate-float-slow">
              {/* iPhone frame */}
              <div
                className="relative w-[340px] bg-coffee-950 rounded-[60px] p-[4px]"
                style={{
                  border: "4px solid rgba(91,58,41,0.5)",
                  boxShadow:
                    "0 30px 80px -20px rgba(91,58,41,0.45), 0 12px 30px -10px rgba(91,58,41,0.30), 0 4px 8px rgba(91,58,41,0.10)",
                }}
              >
                {/* Screen */}
                <div className="relative bg-white rounded-[56px] overflow-hidden" style={{ height: "720px" }}>
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-7 bg-coffee-950 z-20 rounded-b-3xl" />

                  {/* Status bar */}
                  <div className="flex items-center justify-between px-6 pt-3 pb-0 text-[10px] font-semibold text-coffee-900 relative z-10">
                    <span>02:53</span>
                    <div className="w-4 h-2.5 border border-stone-700 rounded-[2px] relative">
                      <div className="absolute inset-[1.5px] right-1 bg-stone-700 rounded-[1px]" />
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[2px] h-1.5 bg-stone-700 rounded-full translate-x-[2px]" />
                    </div>
                  </div>

                  {/* App UI */}
                  <div className="px-5 pt-3">
                    <div className="text-[10px] text-stone-400">Guten Morgen</div>
                    <div className="text-[20px] font-bold text-stone-900 mt-0.5 mb-3 leading-tight">Entdecken</div>

                    {/* Search */}
                    <div className="flex items-center gap-2 bg-stone-100 rounded-2xl px-3 py-2 mb-3">
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                        <circle cx="4.5" cy="4.5" r="3.5" stroke="#9CA3AF" strokeWidth="1.3" />
                        <path d="M7.5 7.5l2 2" stroke="#9CA3AF" strokeWidth="1.3" strokeLinecap="round" />
                      </svg>
                      <span className="text-[10px] text-stone-400">Geschäft suchen...</span>
                    </div>

                    {/* Filter chips */}
                    <div className="flex gap-1.5 mb-3 overflow-hidden">
                      {["Alle", "Café", "Bäckerei", "Restaurant"].map((label, i) => (
                        <div
                          key={label}
                          className={`flex-shrink-0 px-2.5 py-1 rounded-full text-[9px] font-semibold ${
                            i === 0
                              ? "bg-coffee-700 text-white"
                              : "bg-stone-100 text-stone-500 border border-stone-200"
                          }`}
                        >
                          {label}
                        </div>
                      ))}
                    </div>

                    {/* Favorites */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold text-stone-900">Favoriten</span>
                      <span className="text-[9px] text-coffee-700 font-semibold">Alle anzeigen</span>
                    </div>
                    <div className="flex gap-2 mb-3">
                      {[
                        { name: "Bäckerei Schmidt", sub: "Bäckerei · 0.5 km", bg: "bg-stone-200" },
                        { name: "Café Central", sub: "Coffee Shop · 1.2 km", bg: "bg-coffee-800/70" },
                      ].map((item) => (
                        <div key={item.name} className="flex-1 bg-stone-100 rounded-2xl overflow-hidden">
                          <div className={`h-14 ${item.bg} relative`}>
                            <div className="absolute top-1.5 right-1.5 w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-sm">
                              <svg width="7" height="7" viewBox="0 0 7 7" fill="none">
                                <path d="M3.5 1C2.1 1 1 2.1 1 3.5 1 5.5 3.5 6.5 3.5 6.5S6 5.5 6 3.5C6 2.1 4.9 1 3.5 1z" fill="#ef4444" />
                              </svg>
                            </div>
                          </div>
                          <div className="px-2 py-1.5">
                            <div className="text-[9px] font-bold text-stone-800 leading-tight">{item.name}</div>
                            <div className="text-[8px] text-stone-400">{item.sub}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Nearby */}
                    <div className="text-[11px] font-bold text-stone-900 mb-2">In deiner Nähe</div>
                    {[
                      { name: "Bäckerei Schmidt", sub: "Bäckerei · 0.5 km" },
                      { name: "Café Central", sub: "Coffee Shop · 1.2 km" },
                    ].map((item) => (
                      <div key={item.name} className="flex items-center gap-2 mb-2">
                        <div className="w-9 h-9 rounded-xl bg-stone-200 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-[10px] font-semibold text-stone-800">{item.name}</div>
                          <div className="text-[8px] text-stone-400">{item.sub}</div>
                        </div>
                        <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg width="7" height="7" viewBox="0 0 7 7" fill="none">
                            <path d="M3.5 1C2.1 1 1 2.1 1 3.5 1 5.5 3.5 6.5 3.5 6.5S6 5.5 6 3.5C6 2.1 4.9 1 3.5 1z" fill="#ef4444" />
                          </svg>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bottom nav */}
                  <div className="absolute bottom-0 left-0 right-0 h-14 bg-white border-t border-stone-100 flex items-center justify-around px-3 pb-1">
                    {[
                      { label: "Entdecken", active: true, qr: false },
                      { label: "Stempel", active: false, qr: false },
                      { label: "", active: false, qr: true },
                      { label: "Mitteilungen", active: false, qr: false },
                      { label: "Profil", active: false, qr: false },
                    ].map((item, i) => (
                      <div key={i} className="flex flex-col items-center gap-0.5">
                        {item.qr ? (
                          <div className="w-9 h-9 bg-coffee-700 rounded-full flex items-center justify-center -mt-4 shadow-lg shadow-coffee-900/30">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                              <rect x="1" y="1" width="4" height="4" rx="1" stroke="white" strokeWidth="1.1" />
                              <rect x="9" y="1" width="4" height="4" rx="1" stroke="white" strokeWidth="1.1" />
                              <rect x="1" y="9" width="4" height="4" rx="1" stroke="white" strokeWidth="1.1" />
                              <rect x="10" y="10" width="2" height="2" fill="white" />
                              <path d="M9 9h2M11 11v2" stroke="white" strokeWidth="1.1" strokeLinecap="round" />
                            </svg>
                          </div>
                        ) : (
                          <>
                            <div className={`w-3.5 h-3.5 rounded-[3px] ${item.active ? "bg-coffee-700" : "bg-stone-300"}`} />
                            <div className={`text-[6px] font-medium ${item.active ? "text-coffee-700" : "text-stone-400"}`}>{item.label}</div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating reward notification */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1, duration: 0.6 }}
                className="absolute -left-28 top-[28%] bg-cream-50 rounded-2xl shadow-warm-lg border border-coffee-200/70 p-3 w-44"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-coffee-200 flex items-center justify-center flex-shrink-0">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M7 1l1.5 3.1L12 4.7l-2.5 2.4.6 3.5L7 9l-3.1 1.6.6-3.5L2 4.7l3.5-.6L7 1z" fill="#7A5238" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[9px] font-bold text-coffee-900">Gratis Kaffee!</div>
                    <div className="text-[8px] text-coffee-600/80">Café Central · Einlösen</div>
                  </div>
                </div>
              </motion.div>

              {/* Stats badge */}
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="absolute -right-24 bottom-[30%] bg-cream-50 rounded-2xl shadow-warm-lg border border-coffee-200/70 px-4 py-3"
              >
                <div className="text-[8px] text-coffee-600/70 uppercase tracking-wider mb-0.5">Stammkunden</div>
                <div className="text-[22px] font-bold text-coffee-900 leading-none">+32%</div>
                <div className="text-[8px] text-emerald-600 font-semibold mt-1">↑ diesen Monat</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <div className="w-px h-10 bg-gradient-to-b from-coffee-700/40 to-transparent animate-scroll-indicator" />
      </motion.div>
    </section>
  );
}
