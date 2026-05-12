"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { homepageFaqs } from "@/lib/homepage-faqs";

function FAQItem({ q, a, isOpen, onClick }: { q: string; a: string; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-coffee-200/70 last:border-0">
      <button
        onClick={onClick}
        className="w-full flex items-start justify-between gap-4 py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span className={`text-sm font-medium leading-relaxed transition-colors duration-200 ${isOpen ? "text-coffee-800" : "text-coffee-900/85 group-hover:text-coffee-950"}`}>
          {q}
        </span>
        <div className={`flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300 mt-0.5 ${isOpen ? "border-coffee-700 bg-coffee-100 rotate-45" : "border-coffee-300 group-hover:border-coffee-500"}`}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M5 2v6M2 5h6" stroke={isOpen ? "#5B3A29" : "#7A5238"} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-coffee-700/80 leading-relaxed max-w-2xl">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-28 bg-cream-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Left: Header */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              FAQ
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-950 tracking-tight leading-tight mb-5">
              Häufige
              <br />
              Fragen.
            </h2>
            <p className="text-coffee-800/85 text-base leading-relaxed mb-6">
              Antworten zu Stamped, Online Stempelkarten, digitalen Stempelkarten und Kundenbindung per QR-Code.
            </p>
            <a
              href="/kontakt"
              className="inline-flex items-center gap-2 text-coffee-700 hover:text-coffee-900 text-sm font-medium transition-colors duration-200 group"
            >
              Frage zu Stamped stellen
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-1 transition-transform duration-200">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </motion.div>

          {/* Right: Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
          >
            {homepageFaqs.map((faq, i) => (
              <FAQItem
                key={i}
                q={faq.question}
                a={faq.answer}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
