"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PhoneFrame } from "@/components/PhoneFrame";
import {
  CombinedOnboardingScreen,
  EntdeckenDashboardScreen,
  QRCodeSheetScreen,
} from "./CustomerOnboardingScreens";

const benefits = [
  { title: "Immer dabei", desc: "Ihre Stempelkarten sind auf dem Smartphone — nicht mehr in der Brieftasche. Nie wieder vergessen, nie wieder verlieren." },
  { title: "Sofort scannen", desc: "Einfach QR-Code scannen, Stempel sammeln. Kein Download, keine Registrierung nötig." },
  { title: "Belohnungen automatisch", desc: "Sobald Sie genug Stempel gesammelt haben, wird Ihre Belohnung automatisch freigeschaltet." },
  { title: "Alle Lieblingsorte", desc: "Führen Sie Karten von mehreren Gastronomiebetrieben gleichzeitig — alles in einer App." },
  { title: "Benachrichtigungen", desc: "Erhalten Sie eine Erinnerung, wenn ein Stempel fehlt oder eine Belohnung auf Sie wartet." },
  { title: "Datenschutz first", desc: "Ihre Daten bleiben Ihre Daten. Stamped ist vollständig DSGVO-konform." },
];

const steps = [
  {
    num: "01",
    title: "Profil einrichten",
    desc: "Konto, Interessen, Umkreis und Mitteilungen — der gesamte Onboarding-Flow in einem Bildschirm. In unter einer Minute startklar.",
    Screen: CombinedOnboardingScreen,
    time: "19:00",
    annotated: false as const,
  },
  {
    num: "02",
    title: "Geschäfte entdecken",
    desc: "Suche, filtere und markiere Lieblingsorte als Favoriten. Die Tab-Leiste am unteren Rand führt dich zu allem Wichtigen.",
    Screen: EntdeckenDashboardScreen,
    time: "19:01",
    annotated: true as const,
  },
  {
    num: "03",
    title: "QR-Code beim Kauf zeigen",
    desc: "Beim Kassentisch zeigst du deinen persönlichen QR-Code — der Mitarbeiter scannt ihn und du sammelst sofort Stempel.",
    Screen: QRCodeSheetScreen,
    time: "19:01",
    annotated: false as const,
  },
];

export default function KundenContent() {
  return (
    <>
      {/* Hero */}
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
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-cream-50/80 text-coffee-700 border border-coffee-300/50 backdrop-blur-sm shadow-sm mb-6">
              Für Gäste
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-coffee-950 leading-tight tracking-tight mb-6">
              Nie wieder eine
              <br />
              <span className="gradient-text">Stempelkarte verlieren.</span>
            </h1>
            <p className="text-coffee-800/85 text-xl max-w-xl mx-auto leading-relaxed">
              Stamped bringt Ihre Lieblings-Stempelkarten auf das Smartphone — einfach, sicher, immer verfügbar.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-950 tracking-tight">Warum Gäste Stamped lieben.</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="p-6 bg-cream-50 rounded-2xl border border-coffee-200/70 shadow-warm hover:shadow-warm-lg hover:-translate-y-1 transition-all duration-300 hover:border-coffee-300"
              >
                <div className="w-8 h-1 bg-coffee-700 rounded-full mb-5" />
                <h3 className="text-coffee-950 font-semibold mb-2">{b.title}</h3>
                <p className="text-coffee-800/85 text-sm leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* So einfach funktioniert es — 3 step Apple-style flow */}
      <section className="relative py-28 bg-cream-50 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[480px] h-[480px] bg-coffee-200/40 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[420px] h-[420px] bg-coffee-300/25 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20 max-w-2xl mx-auto"
          >
            <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              In 3 Schritten startklar
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-[3.4rem] font-bold text-coffee-950 tracking-[-0.02em] leading-[1.05]">
              So einfach funktioniert es.
            </h2>
            <p className="mt-5 text-coffee-800/85 text-lg leading-relaxed">
              Kein Download. Kein Passwort. Kein Aufwand — von der Anmeldung bis zur ersten Belohnung.
            </p>
          </motion.div>

          <div className="space-y-32 lg:space-y-40">
            {steps.map((step, i) => {
              const reverse = i % 2 === 1;
              const Screen = step.Screen;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                    reverse ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* Phone with recreated UI */}
                  <motion.div
                    initial={{ opacity: 0, y: 40, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="relative flex justify-center"
                  >
                    <div className="absolute inset-0 -m-12 bg-coffee-300/25 rounded-[100px] blur-3xl pointer-events-none" />
                    <div className="relative">
                      <PhoneFrame time={step.time}>
                        <Screen />
                      </PhoneFrame>

                      {step.annotated && <DashboardTabBarAnnotations reverse={reverse} />}
                    </div>
                  </motion.div>

                  {/* Copy */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, delay: 0.25 }}
                    className={reverse ? "lg:pr-8" : "lg:pl-8"}
                  >
                    <div className="inline-flex items-center gap-3 mb-6">
                      <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-coffee-900 text-cream-50 font-bold text-base shadow-warm">
                        {step.num}
                      </div>
                      <span className="text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em]">
                        Schritt {step.num} von 03
                      </span>
                    </div>

                    <h3 className="text-3xl md:text-4xl lg:text-[2.5rem] font-bold text-coffee-950 leading-[1.1] tracking-[-0.02em] mb-5">
                      {step.title}
                    </h3>
                    <p className="text-coffee-800/85 text-base lg:text-lg leading-relaxed max-w-md">
                      {step.desc}
                    </p>

                    {/* Tab bar legend (only for dashboard step) */}
                    {step.annotated && <TabBarLegend />}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-32 text-center"
          >
            <div className="inline-flex flex-col sm:flex-row gap-4 items-center">
              <Link
                href="/stamped-app"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-coffee-900 hover:bg-coffee-950 text-cream-50 font-semibold rounded-xl btn-glow-primary hover:-translate-y-0.5 text-base"
              >
                Jetzt ausprobieren
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <span className="text-coffee-700/85 text-sm">
                Kein Download nötig — direkt im Browser starten.
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

/* ──────────────────────────────────────────────────────────
   Dashboard annotations — distributed naturally across the screen:
     • Search & Favorites: side callouts on outer side
     • Stempel / Mitteilungen / Profil: drop arrows below phone
       horizontally aligned to the tab icons
   QR-Code is intentionally NOT annotated.
   ────────────────────────────────────────────────────────── */
function DashboardTabBarAnnotations({ reverse }: { reverse: boolean }) {
  // outer side of phone = side opposite the copy column
  const outerSide: "left" | "right" = reverse ? "right" : "left";
  // arrow points FROM the pill TOWARD the phone (inward)
  const sideArrowDir: "left" | "right" = outerSide === "left" ? "right" : "left";

  // Side callouts — vertical % is feature center within the phone's full height
  // (search bar ~21%, favoriten cards ~42%; calibrated for EntdeckenDashboardScreen)
  const sideLabels = [
    { label: "Suche", topPct: 21 },
    { label: "Favoriten", topPct: 42 },
  ];

  // Bottom drop arrows — horizontal % is icon center within the phone's outer width 340px
  //   Stempel: 119px / 35%   Mitteilungen: 221px / 65%   Profil: 293px / 86%
  const tabLabels = [
    { label: "Stempel", leftPct: 35 },
    { label: "Mitteilungen", leftPct: 65 },
    { label: "Profil", leftPct: 86 },
  ];

  return (
    <div className="hidden xl:block absolute inset-0 pointer-events-none">
      {/* SIDE callouts (Search + Favorites) */}
      {sideLabels.map((l, i) => (
        <motion.div
          key={l.label}
          initial={{ opacity: 0, x: outerSide === "left" ? -16 : 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 + i * 0.12 }}
          className="absolute flex items-center gap-1.5"
          style={{ top: `${l.topPct}%`, [outerSide]: "-140px" }}
        >
          {sideArrowDir === "right" ? (
            <>
              <Pill text={l.label} />
              <SideArrow direction="right" />
            </>
          ) : (
            <>
              <SideArrow direction="left" />
              <Pill text={l.label} />
            </>
          )}
        </motion.div>
      ))}

      {/* BOTTOM drop arrows (Stempel / Mitteilungen / Profil) */}
      <div className="absolute left-0 right-0 top-full pt-3 h-28">
        {tabLabels.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.6 + i * 0.1 }}
            className="absolute flex flex-col items-center"
            style={{ left: `${item.leftPct}%`, transform: "translateX(-50%)" }}
          >
            <DropArrow />
            <div className="mt-1 px-2.5 py-1 bg-cream-50 border border-coffee-300/60 rounded-full shadow-warm whitespace-nowrap">
              <span className="text-coffee-900 text-[10px] font-bold">{item.label}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Pill({ text }: { text: string }) {
  return (
    <div className="px-3 py-1.5 bg-cream-50 border border-coffee-300/60 rounded-full shadow-warm">
      <span className="text-coffee-900 text-[11px] font-bold whitespace-nowrap">{text}</span>
    </div>
  );
}

function SideArrow({ direction }: { direction: "left" | "right" }) {
  const flip = direction === "left" ? "scale-x-[-1]" : "";
  return (
    <svg width="56" height="20" viewBox="0 0 60 20" fill="none" className={flip}>
      <path
        d="M2 10 Q 30 2, 56 10"
        stroke="#7A5238"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="3 3"
      />
      <path d="M50 6l6 4-6 4" stroke="#7A5238" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function DropArrow() {
  return (
    <svg width="10" height="36" viewBox="0 0 10 36" fill="none">
      <path d="M5 1L1 6h8L5 1z" fill="#7A5238" />
      <line x1="5" y1="6" x2="5" y2="36" stroke="#7A5238" strokeWidth="1.3" strokeDasharray="3 3" strokeLinecap="round" />
    </svg>
  );
}

/* ──────────────────────────────────────────────────────────
   Tab bar legend — alongside the dashboard copy
   ────────────────────────────────────────────────────────── */
function TabBarLegend() {
  const items = [
    { label: "Suche", desc: "Geschäfte schnell finden", icon: <SearchIcon /> },
    { label: "Favoriten", desc: "Lieblingsorte merken", icon: <HeartIcon /> },
    { label: "Stempel", desc: "Karten & Belohnungen", icon: <TicketIcon /> },
    { label: "Mitteilungen", desc: "Aktionen & Updates", icon: <BellIcon /> },
    { label: "Profil", desc: "Konto & Geschäfte", icon: <UserIcon /> },
  ];
  return (
    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md">
      {items.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 * i }}
          className="flex items-center gap-3 p-3 rounded-xl bg-cream-50 border border-coffee-200/70 shadow-warm"
        >
          <div className="w-9 h-9 rounded-lg bg-coffee-100 border border-coffee-200/80 flex items-center justify-center flex-shrink-0 text-coffee-700">
            {item.icon}
          </div>
          <div className="min-w-0">
            <div className="text-coffee-950 text-sm font-bold leading-tight">{item.label}</div>
            <div className="text-coffee-700/85 text-xs leading-tight mt-0.5">{item.desc}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
function HeartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 3C6 1 2 2.5 2 5.5 2 9 8 13 8 13s6-4 6-7.5C14 2.5 10 1 8 3z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}
function TicketIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="2" y="4" width="12" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M5 4v8M11 4v8" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
function BellIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M4 7a4 4 0 118 0v3l1.5 1.5h-11L4 10V7z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M6.5 13.5a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
function UserIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2 14c0-3 2.5-5 6-5s6 2 6 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
