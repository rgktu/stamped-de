"use client";

import { motion } from "framer-motion";

const partners = [
  { name: "STARTUPTEENS" },
  { name: "YFN" },
  { name: "Start Stiftung" },
  { name: "Start Creators" },
];

// Duplicate for seamless marquee loop
const marquee = [...partners, ...partners, ...partners];

export default function Partners() {
  return (
    <section className="relative py-12 bg-cream-50 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Eyebrow header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-3 mb-7"
        >
          <div className="h-px w-10 bg-coffee-300" />
          <span className="text-coffee-700 text-xs font-semibold uppercase tracking-[0.3em]">
            Bekannt aus
          </span>
          <div className="h-px w-10 bg-coffee-300" />
        </motion.div>

        {/* Scrolling marquee */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-cream-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-cream-50 to-transparent z-10 pointer-events-none" />

          <div
            className="flex gap-6 animate-partners-scroll"
            style={{ width: "max-content" }}
          >
            {marquee.map((partner, i) => (
              <motion.div
                key={`${partner.name}-${i}`}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="flex-shrink-0"
              >
                <div className="group min-w-[260px] h-[100px] px-8 flex items-center justify-center bg-cream-50 border border-coffee-200/70 rounded-2xl shadow-warm hover:shadow-warm-lg hover:border-coffee-300 transition-all duration-300">
                  <PartnerLogo name={partner.name} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────
   Brand-style logo placeholders, all hand-built in SVG/JSX
   ────────────────────────────────────────────────────────── */
function PartnerLogo({ name }: { name: string }) {
  switch (name) {
    case "STARTUPTEENS":
      return (
        <div className="text-coffee-900 leading-tight text-center">
          <div className="font-bold text-base tracking-tight">
            <span className="font-extrabold">START</span>
            <span className="font-extrabold text-coffee-700">UP</span>
            <span className="font-extrabold">TEENS</span>
          </div>
          <div className="text-[8px] text-coffee-700/85 font-semibold tracking-[0.18em] mt-1">
            WE EMPOWER INNOVATORS
          </div>
        </div>
      );

    case "YFN":
      return (
        <div className="px-4 py-2 rounded-2xl border-[2.5px] border-coffee-900 text-coffee-900 font-black text-3xl tracking-tight italic">
          YFN
        </div>
      );

    case "Start Creators":
      // Red play-arrow mark + "START" wordmark — 1:1 with reference
      return (
        <div className="flex items-center gap-3">
          <svg width="60" height="46" viewBox="0 0 60 46" fill="none" aria-hidden="true">
            {/*
             * Six right-pointing triangles arranged in 3 columns × 2 rows.
             * Triangle: width 16, height 19, gap-x 2, gap-y 3.
             * Palette: vivid Pantone-style red used by the brand.
             */}
            {[0, 1, 2].map((col) =>
              [0, 1].map((row) => {
                const x = col * 18;
                const y = row * 22;
                return (
                  <polygon
                    key={`${col}-${row}`}
                    points={`${x},${y} ${x},${y + 19} ${x + 16},${y + 9.5}`}
                    fill="#E1251B"
                  />
                );
              })
            )}
          </svg>
          <span
            className="text-[#E1251B] font-black text-[28px] leading-none tracking-[-0.01em]"
            style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
          >
            START
          </span>
        </div>
      );

    case "Start Stiftung":
      // Blue tile only — no wordmark
      return (
        <div
          className="w-20 h-20 rounded-xl flex items-center justify-center text-white font-black text-[22px] leading-[0.95] tracking-wider"
          style={{ background: "#2BA8DB" }}
        >
          <div className="text-center">
            <div>CD</div>
            <div>DR</div>
          </div>
        </div>
      );

    default:
      return <span className="text-coffee-900 font-bold">{name}</span>;
  }
}
