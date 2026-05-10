"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const team = [
  {
    initials: "GÖ",
    name: "Göktu",
    role: "Founder",
    image: "/stamped-founder-1.jpeg",
    objectPosition: "center 40%",
    desc: "Erfinder von Stamped. Treibt Stamped als Vision für eine moderne, papierlose Gastronomie. Schwerpunkt Produkt & Strategie.",
    linkedin: "https://www.linkedin.com/",
    accent: "from-coffee-700 via-coffee-800 to-coffee-950",
  },
  {
    initials: "JO",
    name: "Joshua",
    role: "Founder",
    image: "/founder-2.jpeg",
    objectPosition: "center 10%",
    desc: "Verantwortlich für Technologie, Architektur und die App-Plattform, und dafür, dass alles einfach funktioniert.",
    linkedin: "https://www.linkedin.com/in/joshua-dele-54033b406/",
    accent: "from-coffee-600 via-coffee-700 to-coffee-900",
  },
  {
    initials: "CH",
    name: "Chingiz",
    role: "Project Manager",
    image: "/projectmanager-1.jpeg", // Updated image path
    objectPosition: "60% 15%", // Adjusted position
    desc: "Sorgt dafür, dass Onboarding, Kundenerfolg und Tagesgeschäft reibungslos laufen, für Partner und Team.",
    linkedin: "https://www.linkedin.com/in/chingiz-akbarli/#/",
    accent: "from-coffee-500 via-coffee-700 to-coffee-900",
  },
  {
    initials: "SI",
    name: "Simav",
    role: "Project Managerin",
    image: "/projectmanagerin-2.jpeg",
    objectPosition: "center 20%",
    desc: "Direkter Draht zu Gastronomiebetrieben und Gästen. Übersetzt Feedback in echte Produktverbesserungen.",
    linkedin: "https://www.linkedin.com/in/simav-nassan-9378953b4/",
    accent: "from-coffee-400 via-coffee-600 to-coffee-800",
  },
];

/* ──────────────────────────────────────────────────────────
   Story timeline data
   ────────────────────────────────────────────────────────── */
const story = [
  {
    eyebrow: "Kindheit",
    title: "Joshua & Göktu, Freunde seit der Kindheit",
    body:
      "Bevor irgendjemand an Code, Cafés oder Gründung dachte, gab es eine Freundschaft. Joshua und Göktu sind zusammen aufgewachsen, die Basis für alles, was später kommen sollte.",
    accent: "#7A5238",
  },
  {
    eyebrow: "2025 / 2026",
    title: "Bewerbung bei Start Creators",
    body:
      "Gemeinsam haben wir uns bei Start Creators beworben, und wurden alle vier angenommen. Online-Calls, gegenseitiges Pushen, erste Sessions: der Anfang.",
    accent: "#9C6B45",
  },
  {
    eyebrow: "Coding Camp 1",
    title: "Vom Online-Call zum echten Team",
    body:
      "Joshua, Göktu und Chingiz wurden Mitbewohner während des ersten Camps. Aus Bekanntschaft wurde Freundschaft, aus Freundschaft wurde Vertrauen.",
    accent: "#7A5238",
  },
  {
    eyebrow: "Coding Camp 2",
    title: "Skills + Synergie",
    body:
      "Wir haben gelernt, wie man Produkte baut, und gleichzeitig, wie wir als Team funktionieren. Diese Synergie wurde zur größten Stärke.",
    accent: "#9C6B45",
  },
  {
    eyebrow: "Coding Camp 3",
    title: "1. Platz mit B-L-O-O-M",
    body:
      "Joshua und Göktu pitchten B-L-O-O-M und holten Platz 1. Chingiz war damals nicht im Bloom-Team, die Stamped-Idee existierte aber bereits parallel im Hintergrund.",
    accent: "#5B3A29",
  },
  {
    eyebrow: "Mentor-Empfehlung",
    title: "Pitch bei Startup Teens",
    body:
      "Mentoren sahen das Potenzial und empfahlen uns, Stamped bei Startup Teens zu pitchen. Der Schritt vom Camp-Projekt zum echten Startup begann.",
    accent: "#9C6B45",
  },
  {
    eyebrow: "Team-Erweiterung",
    title: "Chingiz + Simav steigen ein",
    body:
      "Wir holten Chingiz als vertrauten Freund und Simav als starken Unterstützer ins Team. Das finale Stamped-Team war komplett.",
    accent: "#7A5238",
  },
  {
    eyebrow: "Heute",
    title: "Beste Freunde, die ein Startup bauen",
    body:
      "Wir bauen Stamped jeden Tag gemeinsam, als Team, als Freunde, als Menschen, die an dieselbe Vision glauben.",
    accent: "#5B3A29",
  },
];

/* ──────────────────────────────────────────────────────────
   App-Idee storytelling cards
   ────────────────────────────────────────────────────────── */
const ideaSteps = [
  {
    step: "01",
    title: "Web-Design als Wurzel",
    body:
      "Göktu arbeitete jahrelang im Web-Design. Webseiten, Brands, kleine Tools, alles, was Cafés und kleine Betriebe digital sichtbar machte.",
  },
  {
    step: "02",
    title: "Kontext aus dem Familienbetrieb",
    body:
      "Sein Vater führt seit Jahren ein Taxiunternehmen. Göktu wuchs mit dem Verständnis auf, wie kleine Betriebe wirklich funktionieren, und wo es klemmt.",
  },
  {
    step: "03",
    title: "Eine Bestellung, die alles veränderte",
    body:
      "Ein Café-Betreiber kam mit einem Wunsch: nicht noch eine Webseite, eine digitale Stempelkarte, einfach und ohne Aufwand.",
  },
  {
    step: "04",
    title: "Die Idee: Ein Tap, eine Belohnung",
    body:
      "Daraus wurde der erste Funke: ein digitales Stempelsystem mit Ein-Klick-Belohnungen. Klar, schlank, und wirklich für die Gastronomie gedacht.",
  },
  {
    step: "05",
    title: "Mit Joshua zum Produkt",
    body:
      "Anfangs wirkte alles zu komplex. Gemeinsam mit Joshua wurde aus der Idee ein konkretes Produkt, fokussiert, machbar und durchgedacht.",
  },
  {
    step: "06",
    title: "Pitch bei Start Creators",
    body:
      "Wir präsentierten Stamped bei Start Creators. Mentoren sahen Substanz und empfahlen uns für Startup Teens, der Beginn der nächsten Phase.",
  },
];

export default function UeberUnsContent() {
  return (
    <>
      {/* ── Hero ── */}
      <section
        className="relative pt-32 pb-32 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 1300px 700px at 50% 30%, #FFFBF5 0%, #FBF4E8 45%, #F4E9D6 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(91,58,41,1) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute -top-40 -left-32 w-[620px] h-[620px] bg-coffee-300/35 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
        <div className="absolute top-1/3 -right-20 w-[480px] h-[480px] bg-coffee-200/40 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-cream-50/90 text-coffee-800 border border-coffee-300/60 backdrop-blur-sm shadow-warm mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-coffee-600 animate-pulse" />
                Über uns
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-bold text-coffee-950 leading-[1.05] tracking-[-0.02em] mb-6">
                Wir bauen Stamped
                <br />
                <span className="gradient-text">gemeinsam mit der Gastronomie.</span>
              </h1>
              <p className="text-coffee-800/85 text-lg md:text-xl leading-relaxed max-w-lg">
                Vier Köpfe aus Produkt, Technik und Operations, verbunden durch eine Idee: Kundenbindung soll für jeden Café-, Restaurant- und Bäckereibetrieb so einfach sein wie ein QR-Code.
              </p>
            </motion.div>

            {/* Cinematic team backdrop (placeholder) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative"
            >
              <div
                className="relative aspect-[5/4] rounded-3xl overflow-hidden shadow-warm-lg"
                style={{
                  background:
                    "linear-gradient(135deg, #2C1A11 0%, #3D2718 30%, #5B3A29 60%, #7A5238 100%)",
                  boxShadow:
                    "0 30px 80px -20px rgba(91,58,41,0.40), 0 12px 30px -10px rgba(91,58,41,0.25)",
                }}
              >
                <motion.div
                  animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
                  transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-10 -left-10 w-72 h-72 rounded-full"
                  style={{ background: "radial-gradient(circle, rgba(212,163,115,0.55), transparent 60%)" }}
                />
                <motion.div
                  animate={{ x: [0, -25, 0], y: [0, 20, 0] }}
                  transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-10 -right-10 w-80 h-80 rounded-full"
                  style={{ background: "radial-gradient(circle, rgba(232,210,184,0.45), transparent 60%)" }}
                />
                <div
                  className="absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
                    backgroundSize: "32px 32px",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-4 -translate-y-2">
                    {team.map((member, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center text-cream-50 font-bold text-xl shadow-2xl"
                        style={{
                          background: `linear-gradient(135deg, ${i % 2 ? "#9C6B45" : "#7A5238"} 0%, #2C1A11 100%)`,
                          boxShadow: "0 12px 30px -8px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.18)",
                        }}
                      >
                        {member.initials}
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div className="absolute bottom-5 left-5">
                  <div className="px-3 py-1.5 rounded-full bg-cream-50/90 backdrop-blur-md shadow-warm">
                    <span className="text-coffee-800 text-xs font-bold">Das Team hinter Stamped</span>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 -m-12 bg-coffee-300/30 rounded-[60px] blur-3xl pointer-events-none -z-10 animate-pulse-glow" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="relative py-28 bg-cream-100 overflow-hidden" aria-labelledby="team-heading">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-coffee-300/25 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16 max-w-2xl mx-auto"
          >
            <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              Das Team
            </span>
            <h2 id="team-heading" className="text-4xl md:text-5xl font-bold text-coffee-950 tracking-[-0.02em] leading-[1.05]">
              Das Team hinter der Stamped App.
            </h2>
            <p className="mt-5 text-coffee-800/85 text-lg leading-relaxed">
              Vier Personen, gemeinsam verantwortlich für Vision, Technik und Erfolg unserer Partner.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group relative"
              >
                <div
                  className="relative h-full rounded-3xl p-6 overflow-hidden border border-coffee-200/70 transition-all duration-500 group-hover:-translate-y-2"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,251,245,0.85) 0%, rgba(251,244,232,0.7) 100%)",
                    backdropFilter: "blur(24px) saturate(140%)",
                    WebkitBackdropFilter: "blur(24px) saturate(140%)",
                    boxShadow:
                      "0 1px 0 rgba(255,255,255,0.85) inset, 0 24px 48px -16px rgba(91,58,41,0.16), 0 8px 24px -8px rgba(91,58,41,0.10)",
                  }}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className={`absolute -top-12 -right-12 w-40 h-40 rounded-full blur-3xl bg-gradient-to-br ${member.accent} opacity-30`} />
                  </div>

                  <div className="relative mb-5">
                    <div className="relative w-20 h-20 rounded-2xl overflow-hidden shadow-warm-lg group-hover:scale-105 transition-transform duration-500"
                      style={{
                        boxShadow: "0 12px 30px -8px rgba(91,58,41,0.4), inset 0 1px 0 rgba(255,255,255,0.2)",
                      }}
                    >
                      {member.image ? (
                        <Image
                          src={member.image}
                          alt={`${member.name} - ${member.role} von Stamped App`}
                          fill
                          className="object-cover"
                          style={{ objectPosition: member.objectPosition }}
                        />
                      ) : (
                        <div
                          className={`w-full h-full bg-gradient-to-br ${member.accent} flex items-center justify-center text-cream-50 font-bold text-xl`}
                        >
                          {member.initials}
                        </div>
                      )}
                    </div>
                  </div>

                  <h3 className="text-coffee-950 font-bold text-lg mb-1 leading-tight">{member.name}</h3>
                  <p className="text-coffee-700 text-xs font-semibold uppercase tracking-widest mb-4">{member.role}</p>
                  <p className="text-coffee-800/85 text-sm leading-relaxed mb-6">{member.desc}</p>

                  <Link
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-coffee-100 hover:bg-coffee-200 text-coffee-800 text-xs font-bold transition-all duration-200 group-hover:translate-x-0.5"
                  >
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M13.6 13.6h-2.4V9.9c0-.9 0-2-1.2-2s-1.4 1-1.4 2v3.7H6.2V6h2.3v1h0c.3-.6 1.1-1.2 2.2-1.2 2.4 0 2.9 1.6 2.9 3.6v4.2zm-9.5-8.7c-.8 0-1.4-.6-1.4-1.4s.6-1.4 1.4-1.4 1.4.6 1.4 1.4-.6 1.4-1.4 1.4zm1.2 8.7H2.9V6h2.4v7.6z" />
                    </svg>
                    LinkedIn
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* ── Unsere Geschichte (timeline) ── */}
      <section
        className="relative py-32 overflow-hidden"
        aria-labelledby="history-heading" style={{
          background:
            "linear-gradient(180deg, #FBF4E8 0%, #F4E9D6 50%, #ECDCC0 100%)",
        }}
      >
        <div className="absolute -top-40 left-0 w-[520px] h-[520px] bg-coffee-300/30 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[520px] h-[520px] bg-coffee-200/40 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20 max-w-2xl mx-auto"
          >
            <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.3em] mb-4">
              Unsere Geschichte
            </span>
            <h2 id="history-heading" className="text-4xl md:text-5xl lg:text-[3.4rem] font-bold text-coffee-950 tracking-[-0.02em] leading-[1.05]">
              Vom Schulhof
              <br />
              <span className="gradient-text">zum eigenen Startup.</span>
            </h2>
          </motion.div>

          {/* Timeline */}
          <div className="relative max-w-5xl mx-auto">
            {/* Vertical spine */}
            <div
              className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-1/2 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 0%, rgba(122,82,56,0.35) 8%, rgba(122,82,56,0.35) 92%, transparent 100%)",
              }}
            />

            <div className="space-y-12 md:space-y-16">
              {story.map((s, i) => {
                const right = i % 2 === 1;
                return (
                  <motion.div
                    key={s.title}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="relative grid grid-cols-[64px_1fr] md:grid-cols-2 md:gap-16 items-start"
                  >
                    {/* Node + connector, mobile shows it on the left, desktop alternates sides */}
                    <div className="relative md:hidden flex justify-center pt-1">
                      <TimelineNode color={s.accent} />
                    </div>

                    {/* Empty placeholder for opposite side on desktop */}
                    <div className={`hidden md:block ${right ? "order-1" : "order-2"}`} />

                    {/* Content card */}
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.3 }}
                      className={`${right ? "md:order-2" : "md:order-1"} relative`}
                    >
                      {/* Desktop node positioned on the spine */}
                      <div
                        className={`hidden md:flex absolute top-3 ${
                          right ? "-left-[88px]" : "-right-[88px]"
                        } w-12 h-12 items-center justify-center`}
                      >
                        <TimelineNode color={s.accent} />
                      </div>

                      <div
                        className="relative rounded-3xl p-6 md:p-7 border border-coffee-200/70 shadow-warm overflow-hidden"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(255,251,245,0.9) 0%, rgba(251,244,232,0.75) 100%)",
                          backdropFilter: "blur(20px) saturate(140%)",
                          WebkitBackdropFilter: "blur(20px) saturate(140%)",
                          boxShadow:
                            "0 1px 0 rgba(255,255,255,0.85) inset, 0 22px 44px -16px rgba(91,58,41,0.16)",
                        }}
                      >
                        {/* Hover glow accent */}
                        <div
                          className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-30 pointer-events-none"
                          style={{ background: s.accent }}
                        />

                        <div
                          className="text-[10px] font-bold uppercase tracking-[0.25em] mb-2"
                          style={{ color: s.accent }}
                        >
                          {s.eyebrow}
                        </div>
                        <h3 className="text-coffee-950 text-xl md:text-2xl font-bold mb-3 leading-tight tracking-tight">
                          {s.title}
                        </h3>
                        <p className="text-coffee-800/85 text-sm md:text-base leading-relaxed">
                          {s.body}
                        </p>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── App-Idee / Origin Story ── */}
      <section className="relative py-32 bg-cream-50 overflow-hidden">
        <div className="absolute -top-40 right-0 w-[520px] h-[520px] bg-coffee-300/25 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[480px] h-[480px] bg-coffee-200/40 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20 max-w-2xl mx-auto"
          >
            <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.3em] mb-4">
              Wie Stamped entstand
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-[3.4rem] font-bold text-coffee-950 tracking-[-0.02em] leading-[1.05]">
              Die App-Idee
              <br />
              <span className="gradient-text">begann mit einem Kaffee.</span>
            </h2>
            <p className="mt-5 text-coffee-800/85 text-lg leading-relaxed">
              Eine echte Frage aus einem echten Café, und die Erkenntnis, dass Kundenbindung nicht kompliziert sein muss.
            </p>
          </motion.div>

          {/* Step cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ideaSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{ y: -4 }}
                className="group relative rounded-3xl p-6 border border-coffee-200/70 shadow-warm hover:shadow-warm-lg transition-all duration-300 overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,251,245,0.9) 0%, rgba(251,244,232,0.75) 100%)",
                  backdropFilter: "blur(18px) saturate(140%)",
                  WebkitBackdropFilter: "blur(18px) saturate(140%)",
                }}
              >
                {/* Soft hover accent */}
                <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 bg-coffee-300 pointer-events-none" />

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-coffee-900 text-cream-50 font-bold text-base shadow-warm">
                    {step.step}
                  </div>
                  <div className="h-px flex-1 ml-4 bg-coffee-200/80" />
                </div>
                <h3 className="text-coffee-950 text-lg font-bold mb-2 leading-tight tracking-tight">
                  {step.title}
                </h3>
                <p className="text-coffee-800/85 text-sm leading-relaxed">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}

/* Timeline node, animated coffee-toned dot */
function TimelineNode({ color }: { color: string }) {
  return (
    <div className="relative w-6 h-6">
      {/* Outer pulse */}
      <motion.div
        animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-full"
        style={{ background: color, opacity: 0.35 }}
      />
      {/* Solid dot */}
      <div
        className="absolute inset-1.5 rounded-full shadow-warm"
        style={{ background: color, boxShadow: `0 0 0 3px #FBF4E8, 0 8px 16px -4px ${color}` }}
      />
    </div>
  );
}
