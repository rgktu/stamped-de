"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const benefits = [
  "Mehr Stammgäste durch smarte Belohnungen",
  "Kein Papier, kein Aufwand, keine Druckkosten",
  "Kundendaten und Insights in Echtzeit",
  "Automatische Kundenkommunikation",
  "Einfache Integration in Ihren Ablauf",
  "Volle DSGVO-Konformität",
];

const stats = [
  { value: "+32%", label: "Mehr Stammgäste", sub: "nach 90 Tagen" },
  { value: "+18%", label: "Umsatzsteigerung", sub: "ø Gastronomie" },
  { value: "+45%", label: "Mehr Interaktionen", sub: "vs. Papier" },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const statVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
};

export default function Restaurant() {
  return (
    <section className="relative py-28 bg-cream-100 overflow-hidden">
      {/* Soft texture */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(91,58,41,1) 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Dashboard + Stats */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            className="relative"
          >
            {/* Glow */}
            <div className="absolute inset-0 -m-10 bg-coffee-300/30 rounded-[80px] blur-3xl" />

            {/* Stats row */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-3 mb-4 relative"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={statVariants}
                  className="bg-cream-50 border border-coffee-200/70 rounded-2xl p-4 text-center shadow-warm"
                >
                  <div className="text-2xl font-black text-coffee-700 leading-none mb-1">{stat.value}</div>
                  <div className="text-coffee-900 text-[10px] font-semibold leading-tight">{stat.label}</div>
                  <div className="text-coffee-700/85 text-[9px] mt-0.5">{stat.sub}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Dashboard mockup — original dark coffee variant for premium contrast */}
            <div className="relative bg-coffee-950 rounded-2xl border border-coffee-700/60 overflow-hidden shadow-warm-lg">
              {/* Browser header */}
              <div className="flex items-center gap-2 px-5 py-3.5 bg-coffee-900 border-b border-coffee-700/50">
                <div className="flex gap-1.5">
                  {["bg-red-400", "bg-yellow-400", "bg-green-400"].map((c, i) => (
                    <div key={i} className={`w-2.5 h-2.5 rounded-full ${c} opacity-70`} />
                  ))}
                </div>
                <div className="flex-1 mx-4 h-6 bg-coffee-800 rounded-lg flex items-center px-3">
                  <span className="text-coffee-300/90 text-[10px] font-medium">app.stamped.de/dashboard</span>
                </div>
              </div>

              <div className="p-5">
                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[
                    { label: "Aktive Kunden", value: "1.284" },
                    { label: "Stempel heute", value: "47" },
                    { label: "Belohnungen", value: "12" },
                  ].map(({ label, value }) => (
                    <div key={label} className="bg-coffee-800/70 rounded-xl p-3 text-center">
                      <div className="text-cream-50 font-bold text-lg">{value}</div>
                      <div className="text-coffee-300/90 text-[9px] mt-0.5">{label}</div>
                    </div>
                  ))}
                </div>

                {/* Chart */}
                <div className="bg-coffee-800/50 rounded-xl p-4 mb-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-coffee-300/80 text-[10px] font-semibold uppercase tracking-wider">Wachstum</span>
                    <span className="text-emerald-400 text-[10px] font-bold">↑ +32% MTM</span>
                  </div>
                  <div className="flex items-end gap-1.5 h-20 mt-3">
                    {[40, 52, 45, 68, 55, 80, 72, 85, 70, 95, 82, 100].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.05, ease: "easeOut" }}
                        className="flex-1 rounded-sm bg-gradient-to-t from-coffee-500 to-coffee-300"
                        style={{ opacity: 0.65 + (i / 12) * 0.35 }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between text-coffee-300/80 text-[8px] mt-1 font-medium">
                    <span>Jan</span><span>Jun</span><span>Dez</span>
                  </div>
                </div>

                {/* Recent customers */}
                <div className="space-y-2">
                  <div className="text-coffee-300/90 text-[9px] uppercase tracking-wider mb-2">Stammkunden</div>
                  {[
                    { name: "Maria S.", stamps: "8/10", color: "bg-coffee-400" },
                    { name: "Thomas K.", stamps: "10/10", color: "bg-coffee-300" },
                    { name: "Julia M.", stamps: "5/10", color: "bg-coffee-500" },
                  ].map(({ name, stamps, color }) => (
                    <div key={name} className="flex items-center gap-3 py-1.5 border-b border-coffee-700/30 last:border-0">
                      <div className={`w-6 h-6 rounded-full ${color} flex-shrink-0`} />
                      <div className="flex-1">
                        <div className="text-cream-50 text-[11px] font-semibold">{name}</div>
                      </div>
                      <span className="text-coffee-300/90 text-[10px] font-mono">{stamps}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          >
            <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              Für die Gastronomie
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-950 leading-tight tracking-tight mb-6">
              Mehr Stammgäste.
              <br />
              <span className="gradient-text">Weniger Aufwand.</span>
            </h2>
            <p className="text-coffee-800/85 text-lg leading-relaxed mb-8 max-w-md">
              Stamped gibt Ihnen professionelle Kundenbindungs-Tools — ohne IT-Team, ohne Komplexität. Mehr Umsatz durch digitale Transformation, die wirklich funktioniert.
            </p>

            <ul className="space-y-3 mb-10">
              {benefits.map((benefit, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="flex items-center gap-3 text-coffee-800 text-sm"
                >
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-coffee-100 border border-coffee-300/50 flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5l2 2 4-4" stroke="#7A5238" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  {benefit}
                </motion.li>
              ))}
            </ul>

            <Link
              href="/gastronomie"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-coffee-900 hover:bg-coffee-950 text-cream-50 font-semibold rounded-xl btn-glow-primary hover:-translate-y-0.5"
            >
              Mehr für Gastronomie
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
