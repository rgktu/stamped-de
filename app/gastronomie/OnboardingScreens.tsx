"use client";

import { motion } from "framer-motion";
import { PhoneFrame } from "@/components/PhoneFrame";

export { PhoneFrame };

/* ──────────────────────────────────────────────────────────
   Shared atoms
   ────────────────────────────────────────────────────────── */
function BackArrow() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="text-stone-900">
      <path d="M14 5l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StepHeader({ step, total = 6 }: { step: number; total?: number }) {
  const pct = (step / total) * 100;
  return (
    <div className="px-6">
      <div className="flex items-start justify-between mb-3">
        <BackArrow />
        <div className="text-right">
          <div className="text-[10px] text-stone-400 font-medium">Geschäft registrieren</div>
          <div className="text-[12px] text-stone-900 font-bold">
            Schritt {String(step).padStart(2, "0")} von {String(total).padStart(2, "0")}
          </div>
        </div>
      </div>
      <div className="h-[5px] bg-stone-200 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="h-full bg-coffee-800 rounded-full"
        />
      </div>
    </div>
  );
}

function PrimaryDisabledButton({ label = "Weiter" }: { label?: string }) {
  return (
    <div className="bg-stone-200 rounded-full py-3.5 flex items-center justify-center gap-2 cursor-not-allowed">
      <span className="text-stone-400 text-[14px] font-semibold">
        {label}
      </span>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M3 7h8M8 4l3 3-3 3" stroke="#A8A29E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   01, Plan auswählen
   ────────────────────────────────────────────────────────── */
export function PlanSelectionScreen() {
  return (
    <div className="absolute inset-0 top-[58px] pt-2 px-5 flex flex-col">
      <div className="mb-2">
        <BackArrow />
      </div>
      <div className="text-[26px] font-extrabold text-stone-900 leading-tight tracking-tight">
        Wählen Sie Ihr Abo
      </div>
      <p className="text-[11px] text-stone-400 mt-1 mb-3 leading-snug">
        Finden Sie das passende Paket für Ihr Unternehmen.
      </p>

      <div className="flex-1 overflow-hidden space-y-2.5">
        {/* Testphase, selected */}
        <div className="rounded-2xl border-2 border-coffee-700 bg-white p-3.5">
          <div className="text-[12px] font-bold text-stone-900 mb-1">5-Tägige Testphase</div>
          <div className="flex items-baseline gap-1 mb-2.5">
            <span className="text-[26px] font-black text-stone-900 leading-none">0€</span>
            <span className="text-[10px] text-stone-400 font-medium">/Monat</span>
          </div>
          <ul className="space-y-1">
            {["Basis-Funktionen", "1 Benutzer", "E-Mail Support"].map((f) => (
              <li key={f} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full border border-coffee-700 flex items-center justify-center">
                  <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
                    <path d="M1 3l1.5 1.5L5 1.5" stroke="#5B3A29" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-[10px] text-stone-700">{f}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-end mt-1.5">
            <span className="text-[9px] text-coffee-700 font-medium">mehr erfahren</span>
          </div>
        </div>

        {/* Pro */}
        <div className="rounded-2xl border border-stone-200 bg-white p-3.5 relative">
          <div className="flex justify-between items-start mb-1">
            <div className="text-[12px] font-bold text-stone-900">Pro</div>
            <span className="bg-coffee-700 text-white text-[7px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
              ⭐ Empfohlen
            </span>
          </div>
          <div className="flex items-baseline gap-1 mb-2.5">
            <span className="text-[24px] font-black text-stone-900 leading-none">19€</span>
            <span className="text-[10px] text-stone-400 font-medium">/Monat</span>
          </div>
          <ul className="space-y-1">
            {["Alles in Starter", "Unbegrenzte Projekte", "Team-Kollaboration", "Telefon-Support"].map((f) => (
              <li key={f} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full border border-stone-300 flex items-center justify-center">
                  <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
                    <path d="M1 3l1.5 1.5L5 1.5" stroke="#7A5238" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-[10px] text-stone-700">{f}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Premium */}
        <div className="rounded-2xl border border-stone-200 bg-white p-3.5">
          <div className="text-[12px] font-bold text-stone-900 mb-1">Premium</div>
          <div className="flex items-baseline gap-1 mb-2.5">
            <span className="text-[26px] font-black text-stone-900 leading-none">34€</span>
            <span className="text-[10px] text-stone-400 font-medium">/Monat</span>
          </div>
          <ul className="space-y-1">
            {["Alles in Pro", "Eigene Domain", "API-Zugriff", "Persönlicher Berater"].map((f) => (
              <li key={f} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full border border-coffee-700 flex items-center justify-center">
                  <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
                    <path d="M1 3l1.5 1.5L5 1.5" stroke="#5B3A29" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-[10px] text-stone-700">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-1 pb-2 pt-2.5">
        <div className="flex items-center justify-center gap-1.5 text-[8.5px] text-stone-400 mb-2">
          <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
            <path d="M4.5 1L1 2.5v3c0 2 1.5 2.8 3.5 2.8s3.5-.8 3.5-2.8v-3L4.5 1z" stroke="#A8A29E" strokeWidth="0.8" strokeLinejoin="round" />
          </svg>
          <span>Jederzeit kündbar · Sicher & verschlüsselt</span>
        </div>
        <div className="bg-coffee-800 rounded-full py-3 flex items-center justify-center gap-1.5">
          <span className="text-white text-[12px] font-bold">Plan wählen & weiter</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h7M7 3l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   02, Geschäftsdaten
   ────────────────────────────────────────────────────────── */
export function BusinessInfoScreen() {
  return (
    <div className="absolute inset-0 top-[58px] pt-2 flex flex-col">
      <StepHeader step={2} />

      <div className="px-5 pt-4 flex-1 overflow-hidden">
        <div className="text-[20px] font-extrabold text-stone-900 leading-tight tracking-tight">
          Erzählen Sie uns von Ihrem Geschäft
        </div>
        <p className="text-[10px] text-stone-400 mt-1.5 mb-3 leading-snug">
          Dies hilft uns, Ihr Profil optimal auf Ihre Bedürfnisse und Ihr Handwerk abzustimmen.
        </p>

        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-3.5 space-y-3">
          {/* Geschäftsname */}
          <div>
            <div className="flex items-center gap-1.5 mb-1.5">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                <path d="M2 4l1-2h6l1 2v1H2V4zM2 5v5a1 1 0 001 1h6a1 1 0 001-1V5" stroke="#7A5238" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-[8px] font-bold text-coffee-700 uppercase tracking-widest">Name des Geschäfts</span>
            </div>
            <div className="border border-stone-200 rounded-lg px-2.5 py-2">
              <span className="text-[10px] text-stone-300">z.B. L&apos;Osteria</span>
            </div>
          </div>
          {/* Kategorie */}
          <div>
            <div className="flex items-center gap-1.5 mb-1.5">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                <path d="M6 1.5L11 10H1L6 1.5z" stroke="#7A5238" strokeWidth="1" strokeLinejoin="round" />
              </svg>
              <span className="text-[8px] font-bold text-coffee-700 uppercase tracking-widest">Kategorie</span>
            </div>
            <div className="border border-stone-200 rounded-lg px-2.5 py-2 flex items-center justify-between">
              <span className="text-[10px] text-stone-300">Wählen Sie eine Kategorie</span>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 4l3 3 3-3" stroke="#A8A29E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          {/* Adresse */}
          <div>
            <div className="flex items-center gap-1.5 mb-1.5">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                <path d="M10 1L5 6L10 7L7 9L1 11L3 8L1 5L10 1z" stroke="#7A5238" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-[8px] font-bold text-coffee-700 uppercase tracking-widest">Geschäftsadresse</span>
            </div>
            <div className="border border-stone-200 rounded-lg px-2.5 py-2 h-[58px]">
              <span className="text-[10px] text-stone-300">Straße, Hausnummer, PLZ und Stadt</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1.5 mt-4 text-[10px] text-coffee-700">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <circle cx="5" cy="5" r="4" stroke="currentColor" strokeWidth="0.9" />
            <path d="M5 3.5v1.5M5 6v0.4" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
          </svg>
          <span>Warum benötigen wir diese Informationen?</span>
        </div>
      </div>

      <div className="px-5 pb-3 pt-1">
        <PrimaryDisabledButton />
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   03, Rechtliche Informationen
   ────────────────────────────────────────────────────────── */
export function LegalInfoScreen() {
  return (
    <div className="absolute inset-0 top-[58px] pt-2 flex flex-col">
      <StepHeader step={3} />

      <div className="px-5 pt-4 flex-1 overflow-hidden">
        <div className="text-[20px] font-extrabold text-stone-900 leading-tight tracking-tight">
          Rechtliche Informatio…
        </div>
        <p className="text-[10px] text-stone-400 mt-1.5 mb-3 leading-snug">
          Diese Angaben sind für die Rechnungsstellung und Verifizierung zwingend erforderlich.
        </p>

        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-3.5 space-y-3">
          {/* Rechtsform */}
          <div>
            <div className="text-[10px] font-bold text-stone-900 mb-1.5">Rechtsform</div>
            <div className="border border-stone-200 rounded-lg px-2.5 py-2 flex items-center justify-between">
              <span className="text-[10px] text-stone-300">Wählen Sie Ihre Rechtsform</span>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 4l3 3 3-3" stroke="#A8A29E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          {/* USt-IdNr */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-bold text-stone-900">Umsatzsteuer-ID (USt-IdNr.)</span>
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                <circle cx="6" cy="6" r="5" stroke="#A8A29E" strokeWidth="0.9" />
                <path d="M6 5v2.5M6 3.6v0.4" stroke="#A8A29E" strokeWidth="0.9" strokeLinecap="round" />
              </svg>
            </div>
            <div className="border border-stone-200 rounded-lg px-2.5 py-2">
              <span className="text-[10px] text-stone-300">DE123456789</span>
            </div>
          </div>
          {/* Steuernummer */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-bold text-stone-900">Steuernummer</span>
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                <circle cx="6" cy="6" r="5" stroke="#A8A29E" strokeWidth="0.9" />
                <path d="M6 5v2.5M6 3.6v0.4" stroke="#A8A29E" strokeWidth="0.9" strokeLinecap="round" />
              </svg>
            </div>
            <div className="border border-stone-200 rounded-lg px-2.5 py-2">
              <span className="text-[10px] text-stone-300">12/345/67890</span>
            </div>
          </div>
          {/* Confirm */}
          <div className="flex items-center gap-2 pt-1">
            <div className="w-[14px] h-[14px] rounded-full border border-stone-300 flex-shrink-0" />
            <span className="text-[9px] text-stone-400 leading-tight">
              Ich bestätige, dass die steuerlichen Angaben…
            </span>
          </div>
        </div>
      </div>

      <div className="px-5 pb-2 pt-1">
        <PrimaryDisabledButton />
        <div className="text-center mt-2 text-[8px] text-stone-400">
          Haben Sie Fragen?{" "}
          <span className="underline text-stone-500">Kontaktieren Sie unseren Support.</span>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   04, Dokumente hochladen
   ────────────────────────────────────────────────────────── */
export function DocumentUploadScreen() {
  return (
    <div className="absolute inset-0 top-[58px] pt-2 flex flex-col">
      <StepHeader step={4} />

      <div className="px-5 pt-4 flex-1 overflow-hidden">
        <div className="text-[20px] font-extrabold text-stone-900 leading-tight tracking-tight">
          Dokumente hochladen
        </div>
        <p className="text-[10px] text-stone-400 mt-1.5 mb-4 leading-snug">
          Laden Sie Ihre Gewerbeanmeldung oder Arbeitserlaubnis hoch, um Ihr Geschäft zu verifizieren.
        </p>

        {/* Dropzone */}
        <div className="rounded-2xl border-2 border-dashed border-stone-200 bg-white p-5 flex flex-col items-center text-center">
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-14 h-14 rounded-full bg-stone-100 flex items-center justify-center mb-3"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z" stroke="#7A5238" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M14 3v5h5" stroke="#7A5238" strokeWidth="1.5" strokeLinejoin="round" />
              <circle cx="16.5" cy="13.5" r="3.5" fill="#7A5238" />
              <path d="M16.5 12v3M15 13.5l1.5-1.5 1.5 1.5" stroke="white" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
          <div className="text-[12px] font-bold text-stone-900 mb-0.5">Noch kein Dokument ausgewählt</div>
          <div className="text-[9px] text-stone-400 mb-3">PDF, JPG oder PNG (max. 10MB)</div>
          <div className="border border-coffee-700 rounded-full px-4 py-1.5 flex items-center gap-1.5">
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
              <circle cx="6" cy="6" r="5" stroke="#7A5238" strokeWidth="1" />
              <path d="M6 4v4M4 6h4" stroke="#7A5238" strokeWidth="1" strokeLinecap="round" />
            </svg>
            <span className="text-[10px] font-semibold text-coffee-700">Dokument auswählen</span>
          </div>
        </div>

        {/* Security note */}
        <div className="mt-4 bg-stone-100 rounded-xl px-3 py-2.5 flex items-start gap-2">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0 mt-0.5">
            <path d="M7 1L2 3v3.5C2 9.5 7 12 7 12s5-2.5 5-5.5V3L7 1z" stroke="#7A5238" strokeWidth="1" strokeLinejoin="round" />
          </svg>
          <p className="text-[9px] text-stone-500 leading-snug">
            Ihre Daten werden sicher und verschlüsselt verarbeitet. Wir nutzen diese Dokumente ausschließlich zur Verifizierung Ihres Kontos.
          </p>
        </div>
      </div>

      <div className="px-5 pb-3 pt-1">
        <PrimaryDisabledButton />
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   05, Bankverbindung
   ────────────────────────────────────────────────────────── */
export function BankAccountScreen() {
  return (
    <div className="absolute inset-0 top-[58px] pt-2 flex flex-col">
      <StepHeader step={5} />

      <div className="px-5 pt-4 flex-1 overflow-hidden">
        <div className="text-[20px] font-extrabold text-stone-900 leading-tight tracking-tight">
          Bankverbindung
        </div>
        <p className="text-[10px] text-stone-400 mt-1.5 mb-4 leading-snug">
          Hinterlegen Sie Ihr Geschäftskonto für die monatliche Abrechnung.
        </p>

        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-3.5 space-y-3">
          <div>
            <div className="text-[10px] font-bold text-stone-900 mb-1.5">Kontoinhaber</div>
            <div className="border border-stone-200 rounded-lg px-2.5 py-2">
              <span className="text-[10px] text-stone-300">Name des Unternehmens oder Inha…</span>
            </div>
          </div>
          <div>
            <div className="text-[10px] font-bold text-stone-900 mb-1.5">IBAN</div>
            <div className="border border-stone-200 rounded-lg px-2.5 py-2">
              <span className="text-[10px] text-stone-300 tracking-wide">DE00 0000 0000 0000 0000 00</span>
            </div>
          </div>
          <div>
            <div className="text-[10px] font-bold text-stone-900 mb-1.5">BIC</div>
            <div className="border border-stone-200 rounded-lg px-2.5 py-2">
              <span className="text-[10px] text-stone-300 tracking-wide">ABCDEF1XXX</span>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-1 bg-stone-100 rounded-lg p-2">
            <div className="w-7 h-7 rounded-full bg-stone-200 flex items-center justify-center flex-shrink-0">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                <rect x="2.5" y="5.5" width="7" height="5" rx="0.8" stroke="#7A5238" strokeWidth="1" />
                <path d="M4 5.5V4a2 2 0 014 0v1.5" stroke="#7A5238" strokeWidth="1" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-[9px] text-stone-500 truncate">Ihre Daten werden sicher verschlüsselt…</span>
          </div>
        </div>
      </div>

      <div className="px-5 pb-3 pt-1">
        <PrimaryDisabledButton />
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   06, Daten prüfen
   ────────────────────────────────────────────────────────── */
export function ReviewScreen() {
  return (
    <div className="absolute inset-0 top-[58px] pt-2 flex flex-col">
      <StepHeader step={6} />

      <div className="px-5 pt-4 flex-1 overflow-hidden">
        <div className="text-[22px] font-extrabold text-stone-900 leading-tight tracking-tight">
          Daten prüfen
        </div>
        <p className="text-[10px] text-stone-400 mt-1.5 mb-3 leading-snug">
          Bitte kontrollieren Sie Ihre Angaben ein letztes Mal, bevor Sie die Registrierung abschließen.
        </p>

        <div className="space-y-2.5">
          {/* Geschäftsdetails */}
          <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="text-[11px] font-bold text-stone-900">Geschäftsdetails</div>
              <div className="flex items-center gap-1 text-coffee-700">
                <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                  <path d="M9 1.5l1.5 1.5-7 7H2v-1.5l7-7z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
                </svg>
                <span className="text-[9px] font-semibold">Bearbeiten</span>
              </div>
            </div>
            <div className="space-y-1.5">
              {[
                { label: "Unternehmensname", value: "Cafe Dele" },
                { label: "Kategorie", value: "Café" },
                { label: "Rechtsform", value: "UG (haftungsbeschränkt)" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div className="text-[7.5px] text-stone-400 font-bold uppercase tracking-widest">{label}</div>
                  <div className="text-[10px] text-stone-900 font-medium">{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Standort */}
          <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-3">
            <div className="flex items-center justify-between mb-1.5">
              <div className="text-[11px] font-bold text-stone-900">Standort</div>
              <div className="flex items-center gap-1 text-coffee-700">
                <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                  <path d="M9 1.5l1.5 1.5-7 7H2v-1.5l7-7z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
                </svg>
                <span className="text-[9px] font-semibold">Bearbeiten</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                <path d="M6 1c-2 0-3.5 1.5-3.5 3.5 0 2.5 3.5 6 3.5 6s3.5-3.5 3.5-6C9.5 2.5 8 1 6 1z" stroke="#A8A29E" strokeWidth="1" />
                <circle cx="6" cy="4.5" r="1.2" fill="#A8A29E" />
              </svg>
              <span className="text-[10px] text-stone-900">Frankfurterstraße 43</span>
            </div>
          </div>

          {/* Abonnement */}
          <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-stone-900">Abonnement</span>
                <span className="bg-coffee-100 text-coffee-700 text-[6.5px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded">
                  Ausgewählter Plan
                </span>
              </div>
              <div className="flex items-center gap-1 text-coffee-700">
                <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                  <path d="M9 1.5l1.5 1.5-7 7H2v-1.5l7-7z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
                </svg>
                <span className="text-[9px] font-semibold">Bearbeiten</span>
              </div>
            </div>
            <div className="bg-stone-50 rounded-lg p-2 flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-stone-200 flex items-center justify-center flex-shrink-0">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M6 1.5L11 10H1L6 1.5z" stroke="#7A5238" strokeWidth="1" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-bold text-stone-900">5-Tägige Testphase</div>
                <div className="text-[8px] text-stone-400">Inklusive…</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 pb-2 pt-1">
        <p className="text-center text-[7px] text-stone-400 mb-2 leading-snug">
          Durch Klicken auf &quot;Kostenpflichtig registrieren&quot; akzeptieren Sie unsere AGB und Datenschutzbestimmungen.
        </p>
        <div className="bg-coffee-800 rounded-full py-2.5 flex items-center justify-center gap-1.5">
          <span className="text-white text-[12px] font-bold">Kostenpflichtig registrieren</span>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M3 2l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="border border-stone-200 rounded-full py-2 flex items-center justify-center mt-1.5">
          <span className="text-stone-900 text-[11px] font-semibold">Zurück</span>
        </div>
      </div>
    </div>
  );
}
