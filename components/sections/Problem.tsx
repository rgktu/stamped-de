"use client";

import { motion } from "framer-motion";

const problems = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    number: "01",
    title: "Gehen verloren",
    desc: "Papierkarten verschwinden in Taschen, Schubladen oder im Müll — der Kunde fängt von vorne an.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    number: "02",
    title: "Unhygienisch",
    desc: "Dutzende Menschen berühren dieselbe Karte. Nach der Pandemie ein echtes Argument.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    number: "03",
    title: "Unpraktisch",
    desc: "Wer trägt noch Karten? Kunden vergessen sie — und kaufen woanders ein.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    number: "04",
    title: "Altmodisch",
    desc: "Papier signalisiert: Wir haben uns seit 1995 nicht weiterentwickelt. Ihr Markenbild leidet.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M18 20V10M12 20V4M6 20v-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    number: "05",
    title: "Keine Einblicke",
    desc: "Wissen Sie, welche Kunden am häufigsten kommen? Papierkarten geben keine Antworten.",
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
};

export default function Problem() {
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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Das Problem
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-coffee-950 leading-tight tracking-tight">
            Stempelkarten aus Papier
            <br />
            <span className="gradient-text">gehören der Vergangenheit an.</span>
          </h2>
          <p className="mt-5 text-coffee-800/80 text-lg max-w-xl mx-auto leading-relaxed">
            Was früher Standard war, ist heute ein Wettbewerbsnachteil. Fünf Gründe, warum Papier Ihr Geschäft ausbremst.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {problems.map((problem, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className={`group relative p-7 rounded-2xl border border-coffee-200/70 bg-cream-50 shadow-warm hover:shadow-warm-lg hover:border-coffee-300 transition-all duration-300 hover:-translate-y-1 ${i === 4 ? "md:col-span-2 lg:col-span-1" : ""}`}
            >
              {/* Number */}
              <div className="absolute top-6 right-6 text-coffee-300 text-3xl font-black leading-none select-none">
                {problem.number}
              </div>

              {/* Icon */}
              <div className="w-11 h-11 rounded-xl bg-coffee-100 border border-coffee-200/80 flex items-center justify-center text-coffee-700 mb-5 group-hover:bg-coffee-200 group-hover:text-coffee-800 transition-all duration-300">
                {problem.icon}
              </div>

              <h3 className="text-lg font-bold text-coffee-950 mb-2">{problem.title}</h3>
              <p className="text-coffee-800/85 text-sm leading-relaxed">{problem.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom accent */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 h-px divider-warm"
        />
      </div>
    </section>
  );
}
