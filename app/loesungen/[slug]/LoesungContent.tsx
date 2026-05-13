"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PhoneFrame } from "@/components/PhoneFrame";
import { EntdeckenDashboardScreen } from "@/app/kunden/CustomerOnboardingScreens";
import type { Vertical } from "@/lib/verticals";

export default function LoesungContent({ vertical }: { vertical: Vertical }) {
  return (
    <>
      {/* ── Hero ── */}
      <section
        className="relative pt-32 pb-24 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 1100px 600px at 50% 30%, #FFFBF5 0%, #FBF4E8 50%, #F4E9D6 100%)",
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[700px] h-[400px] bg-coffee-300/30 rounded-full blur-[120px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Breadcrumb (visual) */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs text-coffee-700/85">
              <li>
                <Link href="/" className="hover:text-coffee-950 font-medium">
                  Stamped Lösungen-Startseite
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/loesungen" className="hover:text-coffee-950 font-medium">
                  Lösungen
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-coffee-950 font-semibold" aria-current="page">
                {vertical.useCaseLabel}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-cream-50/90 text-coffee-800 border border-coffee-300/60 backdrop-blur-sm shadow-warm mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-coffee-600 animate-pulse" />
                {vertical.eyebrow}
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-[4.4rem] font-bold text-coffee-950 leading-[1.05] tracking-[-0.02em] mb-6">
                {vertical.title.replace(", Stamped App", "")}
                <span className="block gradient-text mt-1">
                  mit der Stamped App.
                </span>
              </h1>
              <p className="text-coffee-800/85 text-lg md:text-xl leading-relaxed max-w-xl mb-10">
                {vertical.subhead}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/stamped-app"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-coffee-900 hover:bg-coffee-950 text-cream-50 font-semibold rounded-xl btn-glow-primary hover:-translate-y-0.5"
                >
                  Branchenlösung starten
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <Link
                  href="/kontakt"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-coffee-900 hover:text-coffee-950 bg-cream-50 hover:bg-cream-100 border border-coffee-400/60 rounded-xl transition-all duration-200 font-semibold shadow-warm hover:shadow-warm-lg"
                >
                  Branchen-Demo anfragen
                </Link>
              </div>
            </motion.div>

            {/* Phone preview */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="hidden lg:flex justify-center relative"
            >
              <div className="absolute inset-0 -m-12 bg-coffee-300/25 rounded-[100px] blur-3xl pointer-events-none" />
              <div className="relative">
                <PhoneFrame time="19:01">
                  <EntdeckenDashboardScreen />
                </PhoneFrame>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Pain points ── */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              Die Realität
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-coffee-950 tracking-[-0.02em] leading-tight">
              Das kennst du.
            </h2>
          </motion.div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vertical.problems.map((problem, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="flex items-start gap-3 p-5 rounded-2xl bg-cream-50 border border-coffee-200/70 shadow-warm"
              >
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-coffee-100 border border-coffee-200/80 flex items-center justify-center text-coffee-700 mt-0.5">
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                    <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </div>
                <span className="text-coffee-800/90 text-sm leading-relaxed pt-0.5">{problem}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Benefits ── */}
      <section className="py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14 max-w-2xl mx-auto"
          >
            <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              {vertical.useCaseLabel}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-coffee-950 tracking-[-0.02em] leading-tight">
              So löst die Stamped App das.
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {vertical.benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-6 bg-cream-50 rounded-2xl border border-coffee-200/70 shadow-warm hover:shadow-warm-lg hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-coffee-100 border border-coffee-200/80 flex items-center justify-center text-coffee-700 mb-4 font-bold text-sm">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-coffee-950 font-bold text-base mb-2 leading-tight">
                  {benefit.title}
                </h3>
                <p className="text-coffee-800/85 text-sm leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              Häufige Fragen
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-coffee-950 tracking-[-0.02em] leading-tight">
              Was du wissen solltest.
            </h2>
          </motion.div>
          <div className="space-y-3">
            {vertical.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group bg-cream-50 border border-coffee-200/70 rounded-2xl shadow-warm overflow-hidden"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 p-5">
                  <span className="text-coffee-950 text-base font-semibold">{faq.question}</span>
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-coffee-100 border border-coffee-300/60 flex items-center justify-center text-coffee-800 group-open:rotate-45 transition-transform duration-300">
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                      <path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                <p className="px-5 pb-5 text-coffee-800/90 text-sm leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cross-links to other verticals ── */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-coffee-950 mb-8 tracking-tight">
            Stamped App für weitere Gastro-Bereiche
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { slug: "cafes", label: "Cafés" },
              { slug: "restaurants", label: "Restaurants" },
              { slug: "baeckereien", label: "Bäckereien" },
              { slug: "bars", label: "Bars" },
              { slug: "imbisse", label: "Imbisse" },
              { slug: "foodtrucks", label: "Foodtrucks" },
              { slug: "eisdielen", label: "Eisdielen" },
            ]
              .filter((v) => v.slug !== vertical.slug)
              .map((v) => (
                <Link
                  key={v.slug}
                  href={`/loesungen/${v.slug}`}
                  className="px-4 py-3 rounded-xl bg-cream-100 border border-coffee-200/70 text-coffee-900 text-sm font-semibold text-center hover:bg-coffee-100 hover:border-coffee-300 transition-all duration-200"
                >
                  {v.label}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
