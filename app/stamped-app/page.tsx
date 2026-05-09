"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppPreview from "@/components/sections/AppPreview";

// Cards configuration — same as Hero section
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

export default function StampedAppPage() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden">
        {/* Unified Background Container */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 1200px 800px at 30% 20%, #FFFBF5 0%, #FBF4E8 35%, #F4E9D6 70%, #ECDCC0 100%)",
          }}
        />

        {/* Subtle dotted texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.07]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(91,58,41,1) 1px, transparent 0)`,
            backgroundSize: "26px 26px",
          }}
        />

        {/* Warm radial glow */}
        <div className="absolute top-1/3 left-1/4 w-[700px] h-[500px] bg-coffee-300/30 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 w-[500px] h-[400px] bg-coffee-200/40 rounded-full blur-[120px] pointer-events-none" />

        {/* Falling 3D stamp cards — spanning full page */}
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
                "--card-scale": card.scale,
                "--card-opacity": card.opacity,
                "--drift-x": card.driftX,
                "--fall-duration": card.duration,
                "--fall-delay": card.delay,
              } as React.CSSProperties}
            >
              <PaperStampCard3D filled={stampsFilled[idx]} />
            </div>
          ))}
        </div>

        {/* Video Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
          {/* Content */}
          <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center">
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-cream-50/90 text-coffee-800 border border-coffee-300/60 backdrop-blur-sm shadow-warm mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-coffee-600 animate-pulse" />
                Entdecke die Stamped App
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-coffee-950 leading-[1.04] tracking-tight mb-6">
              Kundentreuheit
              <br />
              <span className="gradient-text">leicht gemacht.</span>
            </h1>

            <p className="text-lg md:text-xl text-coffee-800/85 max-w-2xl mx-auto leading-relaxed mb-12">
              Sieh dir an, wie Stamped dein Geschäft transformiert — vom ersten QR-Code bis zur nächsten Belohnung.
            </p>

            {/* VIDEO CONTAINER — Ersetze den Inhalt dieser Div mit deinem Video */}
            <div className="relative max-w-4xl mx-auto mb-12">
              <div
                className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl border border-coffee-200/40 bg-black"
                style={{
                  boxShadow:
                    "0 20px 60px -15px rgba(91,58,41,0.3), 0 8px 20px -10px rgba(91,58,41,0.15)",
                }}
              >
                {/* YouTube Video Embed */}
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/ZmKzGlYNgLE"
                  title="Stamped App Demo"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ width: '100%', height: '100%' }}
                />
              </div>
            </div>

            {/* Scroll indicator */}
            <div className="flex flex-col items-center gap-2 text-coffee-700/60">
              <span className="text-sm font-medium">Erfahre mehr</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="animate-bounce"
              >
                <path
                  d="M10 16v-8M10 16l-3-3m3 3l3-3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </section>

        {/* App Preview Section — seamless continuation, no divider */}
        <section className="relative py-28 overflow-hidden" style={{ background: "linear-gradient(to bottom, rgba(251,244,232,1) 0%, rgba(251,244,232,0.95) 50%, rgba(250,248,243,1) 100%)" }}>
          <AppPreview />
        </section>
      </main>
      <Footer />
    </>
  );
}

