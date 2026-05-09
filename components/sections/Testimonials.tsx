"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Seit wir Stamped einsetzen, kommen unsere Stammgäste spürbar häufiger zurück. Die Einrichtung war in zehn Minuten erledigt — das hätte ich nie erwartet.",
    name: "Maria S.",
    role: "Inhaberin",
    company: "Café Rosé, München",
    initials: "MS",
    rating: 5,
  },
  {
    quote: "Unsere Kunden fragen uns jetzt aktiv nach der Stempelkarte. Das passierte mit dem alten Papier nie. Stamped hat unsere Kundenbindung auf ein neues Level gehoben.",
    name: "Thomas K.",
    role: "Geschäftsführer",
    company: "Bäckerei Goldkorn, Hamburg",
    initials: "TK",
    rating: 5,
  },
  {
    quote: "Endlich keine verlorenen Stempelkarten mehr. Unsere Gäste lieben die einfache App, und wir lieben die Einblicke ins Kaufverhalten. Absolut empfehlenswert.",
    name: "Julia M.",
    role: "Restaurantleiterin",
    company: "Bistro Harmonie, Berlin",
    initials: "JM",
    rating: 5,
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
};

export default function Testimonials() {
  return (
    <section className="py-28 bg-cream-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Kundenstimmen
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-950 tracking-tight">
            Was unsere Kunden sagen.
          </h2>
          <div className="flex items-center justify-center gap-1 mt-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} width="18" height="18" viewBox="0 0 18 18" fill="#9C6B45">
                <path d="M9 1.5l2 4 4.5.7-3.2 3.1.8 4.5L9 12l-4.1 2.2.8-4.5L2.5 6.2l4.5-.7L9 1.5z" />
              </svg>
            ))}
            <span className="ml-2 text-coffee-700/60 text-sm">5,0 · Echte Erfahrungen</span>
          </div>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="relative bg-cream-50 rounded-2xl border border-coffee-200/70 p-7 shadow-warm hover:shadow-warm-lg hover:-translate-y-1 hover:border-coffee-300 transition-all duration-300"
            >
              {/* Quote */}
              <div className="text-coffee-300 text-6xl font-serif leading-none mb-3 -mt-1 select-none">&quot;</div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <svg key={j} width="13" height="13" viewBox="0 0 14 14" fill="#9C6B45">
                    <path d="M7 1l1.5 3.1L12 4.7l-2.5 2.4.6 3.5L7 9l-3.1 1.6.6-3.5L2 4.7l3.5-.6L7 1z" />
                  </svg>
                ))}
              </div>

              <p className="text-coffee-800 text-sm leading-relaxed mb-6 italic">
                &bdquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-coffee-700 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <span className="text-cream-50 text-xs font-bold">{testimonial.initials}</span>
                </div>
                <div>
                  <div className="text-coffee-950 text-sm font-semibold">{testimonial.name}</div>
                  <div className="text-coffee-600/80 text-xs">{testimonial.role} · {testimonial.company}</div>
                </div>
              </div>

              {/* Verified */}
              <div className="absolute top-5 right-5 flex items-center gap-1">
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="6" fill="#9C6B45" opacity="0.18" />
                  <path d="M4.5 7l2 2 3-3" stroke="#7A5238" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-coffee-700/85 text-[10px] font-semibold">Verifiziert</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
