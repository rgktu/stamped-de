"use client";

import { motion } from "framer-motion";

export default function FAQHero() {
  return (
    <section
      className="relative pt-32 pb-16 overflow-hidden text-center"
      style={{
        background:
          "radial-gradient(ellipse 900px 500px at 50% 30%, #FFFBF5 0%, #FBF4E8 50%, #F4E9D6 100%)",
      }}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[400px] bg-coffee-300/30 rounded-full blur-[120px]" />
      </div>
      <div className="relative max-w-2xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-cream-50/80 text-coffee-700 border border-coffee-300/50 backdrop-blur-sm shadow-sm mb-6">
            FAQ
          </span>
          <h1 className="text-5xl md:text-6xl font-bold text-coffee-950 tracking-tight leading-tight mb-5">
            Häufige Fragen.
          </h1>
          <p className="text-coffee-800/85 text-xl leading-relaxed">
            Alles, was Sie über Stamped wissen möchten. Falls Ihre Frage nicht dabei ist — schreiben Sie uns.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
