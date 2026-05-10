"use client";

import { motion } from "framer-motion";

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

function CenteredTitleHeader({ title }: { title: string }) {
  return (
    <div className="px-5 flex items-center relative h-9">
      <BackArrow />
      <div className="absolute left-0 right-0 text-center text-[14px] font-bold text-stone-900 pointer-events-none">
        {title}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   01, Combined onboarding flow
   Profile setup + Interests + Radius + Notifications + CTA
   All in one continuous "scrollable" phone surface.
   ────────────────────────────────────────────────────────── */
export function CombinedOnboardingScreen() {
  return (
    <div className="absolute inset-0 top-[58px] pt-2 flex flex-col bg-stone-100/60 overflow-hidden">
      <CenteredTitleHeader title="Kunden-Profil" />

      <div className="px-3 pt-2.5 space-y-2 flex-1">
        {/* Fast geschafft */}
        <div className="bg-white rounded-2xl p-3 text-center shadow-sm">
          <div className="w-9 h-9 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-1.5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="6" width="18" height="13" rx="2" stroke="#7A5238" strokeWidth="1.6" />
              <circle cx="9" cy="12" r="2" stroke="#7A5238" strokeWidth="1.4" />
              <path d="M14 11h4M14 14h4M6.5 16.5c0-1.4 1.2-2.5 2.5-2.5s2.5 1.1 2.5 2.5" stroke="#7A5238" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </div>
          <h2 className="text-[13px] font-extrabold text-stone-900 mb-0.5">Fast geschafft!</h2>
          <p className="text-[8px] text-stone-400 leading-snug px-2">
            Richte dein Kundenprofil ein, damit Stempelkarten und Angebote besser zu dir passen.
          </p>
        </div>

        {/* Dein Konto */}
        <div className="bg-white rounded-2xl p-3 shadow-sm">
          <div className="flex items-center gap-1.5 mb-2">
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
              <circle cx="6" cy="4" r="2" fill="#7A5238" />
              <path d="M2 11c0-2.5 1.8-4 4-4s4 1.5 4 4" fill="#7A5238" />
            </svg>
            <span className="text-[11px] font-bold text-stone-900">Dein Konto</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-coffee-100 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="6" r="3" fill="#7A5238" />
                <path d="M2 14c0-3 2.5-5 6-5s6 2 6 5" fill="#7A5238" />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-stone-900 truncate">Stamped</div>
              <div className="text-[8px] text-stone-400 truncate">testkunde@stampedapp.de</div>
            </div>
          </div>
        </div>

        {/* Interessen */}
        <div className="bg-white rounded-2xl p-3 shadow-sm">
          <div className="flex items-center gap-1.5 mb-1.5">
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
              <path d="M6 1l1.2 2.4 2.6.4-1.9 1.8.4 2.6L6 7l-2.3 1.2.4-2.6L2.2 3.8l2.6-.4L6 1z" fill="#7A5238" />
            </svg>
            <span className="text-[11px] font-bold text-stone-900">Interessen</span>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {["Alle", "Café", "Bäckerei", "Restaurant", "Bar", "Snack"].map((c, i) => (
              <div
                key={c}
                className={`rounded-full py-1.5 text-center text-[8.5px] font-bold ${
                  i === 0 ? "bg-coffee-700 text-white" : "bg-stone-100 text-stone-900"
                }`}
              >
                {c}
              </div>
            ))}
          </div>
        </div>

        {/* Umkreis */}
        <div className="bg-white rounded-2xl p-3 shadow-sm">
          <div className="flex items-center gap-1.5 mb-2">
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
              <path d="M11 1L5.5 6.5L11 7L8 9L1 11L3 8L1 5L11 1z" stroke="#7A5238" strokeWidth="1" strokeLinejoin="round" fill="#7A5238" />
            </svg>
            <span className="text-[11px] font-bold text-stone-900">Umkreis</span>
            <div className="ml-auto px-2 py-0.5 bg-coffee-100 rounded-full">
              <span className="text-[9px] font-bold text-coffee-700">5 km</span>
            </div>
          </div>
          <div className="relative h-1.5 bg-stone-200 rounded-full">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "16%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute left-0 top-0 h-full bg-coffee-800 rounded-full"
            />
            <div className="absolute left-[16%] top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full shadow border border-stone-200" />
          </div>
          <div className="flex justify-between text-[7px] text-stone-400 mt-1">
            <span>1 km</span>
            <span>25 km</span>
          </div>
        </div>

        {/* Mitteilungen */}
        <div className="bg-white rounded-2xl p-3 shadow-sm">
          <div className="flex items-center gap-1.5 mb-2">
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
              <path d="M3 5a3 3 0 116 0v3l1 1H2l1-1V5z" stroke="#7A5238" strokeWidth="1" strokeLinejoin="round" fill="#7A5238" />
              <path d="M5 10.5h2" stroke="#7A5238" strokeWidth="1" strokeLinecap="round" />
            </svg>
            <span className="text-[11px] font-bold text-stone-900">Mitteilungen</span>
          </div>
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-bold text-stone-900 leading-tight">
                Angebote und Belohnungen erhalten
              </div>
              <p className="text-[7.5px] text-stone-400 leading-snug mt-1">
                Mitteilungen bei neuen Aktionen oder Belohnungen.
              </p>
            </div>
            <div className="w-8 h-4.5 rounded-full bg-coffee-700 flex items-center px-0.5 justify-end flex-shrink-0" style={{ height: "18px" }}>
              <div className="w-3.5 h-3.5 rounded-full bg-white shadow" />
            </div>
          </div>
        </div>

        {/* Konto vorbereitet badge */}
        <div className="bg-stone-100 rounded-2xl p-2.5 flex items-start gap-2">
          <div className="flex-shrink-0 mt-0.5">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M8 1l1.4 1.5L11.5 2l.4 2.1L14 4.5l-1 1.9 1 1.9-2.1.4-.4 2.1-2.1-.5L8 11.8l-1.4-1.5L4.5 10.7l-.4-2.1L2 8l1-1.9-1-1.9L4.1 3.8L4.5 1.7L6.6 2.2L8 1z" fill="#7A5238" />
              <path d="M5.5 8l1.5 1.5L11 5.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <div className="text-[10px] font-bold text-stone-900">Dein Konto ist vorbereitet</div>
            <p className="text-[7.5px] text-stone-400 leading-snug">
              Nach dem Start kommst du direkt in die App.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-3 pb-3 pt-1.5">
        <div className="bg-coffee-800 rounded-full py-2.5 flex items-center justify-center gap-1.5">
          <span className="text-white text-[11px] font-bold">Profil erstellen & starten</span>
          <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
            <path d="M3 6h6M7 3l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   02, Entdecken Dashboard (improved: larger cards, modern placeholders)
   ────────────────────────────────────────────────────────── */
export function EntdeckenDashboardScreen({ large = false }: { large?: boolean } = {}) {
  // Größere Variante (für PhoneFrame size="lg" / 380px) → atmet richtig
  // Default-Variante bleibt kompakt für Kunden-Seite Step 2 (md / 340px)
  const t = (sm: string, lg: string) => (large ? lg : sm);
  return (
    <div className={`absolute inset-0 ${large ? "top-[64px]" : "top-[58px]"} pt-2 flex flex-col`}>
      <div className={`${large ? "px-6" : "px-5"} pt-1`}>
        <div className={`${t("text-[11px]", "text-[13px]")} text-stone-400`}>Guten Morgen</div>
        <div className={`${t("text-[26px]", "text-[30px]")} font-extrabold text-stone-900 leading-tight mt-0.5`}>
          Entdecken
        </div>
      </div>

      <div className={`${large ? "px-6 mt-4 space-y-4" : "px-5 mt-3.5 space-y-3.5"} flex-1 overflow-hidden`}>
        {/* Search */}
        <div className={`bg-stone-100 rounded-2xl ${large ? "px-5 py-3.5" : "px-4 py-3"} flex items-center gap-2.5`}>
          <svg width={large ? 16 : 14} height={large ? 16 : 14} viewBox="0 0 14 14" fill="none">
            <circle cx="6" cy="6" r="4" stroke="#A8A29E" strokeWidth="1.5" />
            <path d="M9 9l3.5 3.5" stroke="#A8A29E" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className={`${t("text-[11px]", "text-[13px]")} text-stone-400 font-medium`}>Geschäft suchen…</span>
        </div>

        {/* Filter chips */}
        <div className="flex gap-2">
          {["Alle", "Café", "Bäckerei", "Restaurant"].map((label, i) => (
            <div
              key={label}
              className={`${large ? "px-4 py-2" : "px-3.5 py-1.5"} rounded-full ${t("text-[10px]", "text-[11.5px]")} font-bold ${
                i === 0 ? "bg-coffee-700 text-white" : "bg-stone-100 text-stone-700"
              }`}
            >
              {label}
            </div>
          ))}
        </div>

        {/* Favoriten header */}
        <div className="flex items-center justify-between">
          <span className={`${t("text-[13px]", "text-[15px]")} font-extrabold text-stone-900`}>Favoriten</span>
          <span className={`${t("text-[10px]", "text-[11px]")} text-coffee-700 font-semibold`}>Alle anzeigen</span>
        </div>

        {/* Favoriten cards */}
        <div className={`grid grid-cols-2 ${large ? "gap-3" : "gap-2.5"}`}>
          <FavoritePlaceholderCard kind="bakery" name="Bäckerei Schmidt" sub="Bäckerei · 0.5 km" large={large} />
          <FavoritePlaceholderCard kind="cafe" name="Café Central" sub="Coffee Shop · 1.2 km" large={large} />
        </div>

        {/* In deiner Nähe header */}
        <div className={`${t("text-[13px]", "text-[15px]")} font-extrabold text-stone-900`}>In deiner Nähe</div>

        {/* Nearby items */}
        <div className={`${large ? "space-y-2.5" : "space-y-2"}`}>
          <NearbyItem kind="bakery" name="Bäckerei Schmidt" sub="Bäckerei · 0.5 km" large={large} />
          <NearbyItem kind="cafe" name="Café Central" sub="Coffee Shop · 1.2 km" large={large} />
        </div>
      </div>

      <BottomNav active="entdecken" />
    </div>
  );
}

function FavoritePlaceholderCard({
  kind,
  name,
  sub,
  large,
}: {
  kind: "bakery" | "cafe";
  name: string;
  sub: string;
  large?: boolean;
}) {
  return (
    <div>
      <div className={`relative ${large ? "h-[110px]" : "h-[88px]"} rounded-xl overflow-hidden`}>
        <PlaceholderArtwork kind={kind} />
        <div className={`absolute ${large ? "top-2 right-2 w-7 h-7" : "top-1.5 right-1.5 w-6 h-6"} rounded-full bg-white shadow-sm flex items-center justify-center`}>
          <svg width={large ? 13 : 11} height={large ? 13 : 11} viewBox="0 0 10 10" fill="#ef4444">
            <path d="M5 1.5C3.5 0 1 1 1 3.2c0 2.3 4 5 4 5s4-2.7 4-5C9 1 6.5 0 5 1.5z" />
          </svg>
        </div>
      </div>
      <div className={`${large ? "text-[13px]" : "text-[11px]"} font-bold text-stone-900 mt-2 truncate`}>{name}</div>
      <div className={`${large ? "text-[10.5px]" : "text-[9px]"} text-stone-400`}>{sub}</div>
    </div>
  );
}

function NearbyItem({
  kind,
  name,
  sub,
  large,
}: {
  kind: "bakery" | "cafe";
  name: string;
  sub: string;
  large?: boolean;
}) {
  return (
    <div className={`bg-white rounded-2xl border border-stone-100 ${large ? "p-2.5 gap-3" : "p-2 gap-2.5"} flex items-center shadow-sm`}>
      <div className={`${large ? "w-13 h-13" : "w-11 h-11"} rounded-xl overflow-hidden flex-shrink-0`} style={large ? { width: 52, height: 52 } : undefined}>
        <PlaceholderArtwork kind={kind} />
      </div>
      <div className="flex-1 min-w-0">
        <div className={`${large ? "text-[13px]" : "text-[11px]"} font-bold text-stone-900 truncate`}>{name}</div>
        <div className={`${large ? "text-[10.5px]" : "text-[9px]"} text-stone-400`}>{sub}</div>
      </div>
      <div className={`${large ? "w-7 h-7" : "w-6 h-6"} rounded-full bg-white border border-stone-100 flex items-center justify-center flex-shrink-0`}>
        <svg width={large ? 12 : 10} height={large ? 12 : 10} viewBox="0 0 10 10" fill="#ef4444">
          <path d="M5 1.5C3.5 0 1 1 1 3.2c0 2.3 4 5 4 5s4-2.7 4-5C9 1 6.5 0 5 1.5z" />
        </svg>
      </div>
    </div>
  );
}

function PlaceholderArtwork({ kind }: { kind: "bakery" | "cafe" }) {
  if (kind === "bakery") {
    return (
      <div className="w-full h-full relative" style={{ background: "linear-gradient(135deg, #FCE9C8 0%, #F4D9A6 50%, #E8C281 100%)" }}>
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-60">
          <ellipse cx="30" cy="65" rx="14" ry="9" fill="#A86F35" opacity="0.7" />
          <ellipse cx="50" cy="65" rx="14" ry="9" fill="#8B5A2B" opacity="0.8" />
          <ellipse cx="70" cy="65" rx="14" ry="9" fill="#A86F35" opacity="0.7" />
          <ellipse cx="40" cy="48" rx="10" ry="6" fill="#C18A4F" opacity="0.6" />
          <ellipse cx="60" cy="48" rx="10" ry="6" fill="#C18A4F" opacity="0.6" />
        </svg>
      </div>
    );
  }
  return (
    <div className="w-full h-full relative" style={{ background: "linear-gradient(135deg, #6B4423 0%, #8B5A2B 50%, #A86F35 100%)" }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-90">
        <circle cx="50" cy="50" r="22" fill="#3D2114" />
        <circle cx="50" cy="50" r="18" fill="#6B4423" />
        <circle cx="50" cy="50" r="11" fill="#D4A373" />
        <ellipse cx="44" cy="46" rx="3" ry="4" fill="#FBF4E8" opacity="0.5" />
        <path d="M68 52 Q 78 52, 78 60 Q 78 68, 68 68" fill="none" stroke="#3D2114" strokeWidth="2" />
      </svg>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   03, Mein QR-Code (smaller QR + new identity)
   ────────────────────────────────────────────────────────── */
export function QRCodeSheetScreen() {
  return (
    <div className="absolute inset-0 top-[58px] flex flex-col">
      <div className="h-3 bg-stone-300/60 -mt-1" />
      <div className="bg-stone-100 rounded-t-3xl flex-1 pt-2.5 overflow-hidden relative">
        <div className="w-9 h-1 bg-stone-300 rounded-full mx-auto mb-3" />

        {/* Header */}
        <div className="px-5 flex items-center justify-between">
          <div className="w-7 h-7 rounded-full bg-white shadow flex items-center justify-center">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 2l6 6M8 2L2 8" stroke="#1c1917" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-[12px] font-bold text-stone-900">Mein QR-Code</span>
          <div className="w-7" />
        </div>

        <div className="px-5 mt-4 text-center">
          <div className="text-[18px] font-extrabold text-stone-900 leading-tight">Beim Kauf vorzeigen</div>
          <p className="text-[9px] text-stone-400 mt-1.5 leading-snug">
            Der Mitarbeiter scannt diesen Code, damit deine Stempel automatisch deinem Konto hinzugefügt werden.
          </p>
        </div>

        {/* QR card with smaller QR */}
        <div className="px-5 mt-3">
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <div className="relative w-[78%] aspect-square mx-auto">
              <Bracket position="tl" />
              <Bracket position="tr" />
              <Bracket position="bl" />
              <Bracket position="br" />
              <FakeQRCode />
            </div>
            <div className="text-center mt-3">
              <div className="text-[8px] text-stone-400 font-bold uppercase tracking-widest">Kunden-ID</div>
              <div className="text-[20px] font-extrabold text-stone-900 tracking-wider mt-0.5">8071 8695</div>
            </div>
          </div>
        </div>

        {/* User row, Stamped / testkunde@stampedapp.de */}
        <div className="px-5 mt-3">
          <div className="bg-white rounded-2xl shadow-sm p-3 flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-coffee-100 flex items-center justify-center flex-shrink-0">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="6" r="3" fill="#7A5238" />
                <path d="M2 14c0-3 2.5-5 6-5s6 2 6 5" fill="#7A5238" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[12px] font-bold text-stone-900 truncate">Stamped</div>
              <div className="text-[9px] text-stone-400 truncate">testkunde@stampedapp.de</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bracket({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const map: Record<string, string> = {
    tl: "top-0 left-0 border-l-2 border-t-2 rounded-tl-md",
    tr: "top-0 right-0 border-r-2 border-t-2 rounded-tr-md",
    bl: "bottom-0 left-0 border-l-2 border-b-2 rounded-bl-md",
    br: "bottom-0 right-0 border-r-2 border-b-2 rounded-br-md",
  };
  return <div className={`absolute w-3.5 h-3.5 border-coffee-700 ${map[position]}`} />;
}

function FakeQRCode() {
  const cells = [
    "1111111010101011111111",
    "1000001011001011000001",
    "1011101001110111011101",
    "1011101001011011011101",
    "1011101010110011011101",
    "1000001011000111000001",
    "1111111010101011111111",
    "0000000010110100000000",
    "1010110001101011001100",
    "0110011110001110110001",
    "1100101010110010101011",
    "0101110110011001110110",
    "1010001100101010001101",
    "1110110011010111011001",
    "0001011010110000010110",
    "1100110001011111100101",
    "0110001101110000110001",
    "0000000010101110001011",
    "1111111010110111010100",
    "1000001010001010101010",
    "1011101011110111011010",
    "1011101001100100110010",
  ];
  return (
    <div className="absolute inset-2 flex items-center justify-center">
      <div className="grid w-full h-full" style={{ gridTemplateColumns: "repeat(22, 1fr)", gridTemplateRows: "repeat(22, 1fr)" }}>
        {cells.flatMap((row, r) =>
          row.split("").map((c, x) => (
            <div key={`${r}-${x}`} className={c === "1" ? "bg-stone-900" : "bg-transparent"} />
          ))
        )}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   Bottom nav (shared)
   ────────────────────────────────────────────────────────── */
export function BottomNav({ active }: { active: "entdecken" | "stempel" | "mitteilungen" | "profil" }) {
  const items = [
    { key: "entdecken", label: "Entdecken", icon: <CompassIcon /> },
    { key: "stempel", label: "Stempel", icon: <TicketIcon /> },
    { key: "mitteilungen", label: "Mitteilungen", icon: <BellIcon /> },
    { key: "profil", label: "Profil", icon: <UserIcon /> },
  ] as const;

  return (
    <div className="relative h-14 bg-white border-t border-stone-100 mt-auto">
      <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-coffee-700 flex items-center justify-center shadow-lg z-10">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <rect x="2" y="2" width="4" height="4" rx="1" stroke="white" strokeWidth="1.2" />
          <rect x="10" y="2" width="4" height="4" rx="1" stroke="white" strokeWidth="1.2" />
          <rect x="2" y="10" width="4" height="4" rx="1" stroke="white" strokeWidth="1.2" />
          <rect x="11" y="11" width="2.5" height="2.5" fill="white" />
          <path d="M10 10h2M12 12v2" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>
      <div className="grid grid-cols-4 h-full pt-1.5">
        {items.map((item, i) => (
          <div key={item.key} className={`flex flex-col items-center justify-center gap-0.5 ${i === 1 ? "pr-5" : i === 2 ? "pl-5" : ""}`}>
            <div className={active === item.key ? "text-coffee-700" : "text-stone-400"}>
              {item.icon}
            </div>
            <span className={`text-[7px] ${active === item.key ? "text-coffee-700 font-bold" : "text-stone-400 font-medium"}`}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CompassIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M10.5 5.5L9 9l-3.5 1.5L7 7z" fill="currentColor" />
    </svg>
  );
}
function TicketIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <rect x="2" y="4" width="12" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5 4v8M11 4v8" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
function BellIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M4 7a4 4 0 118 0v3l1.5 1.5h-11L4 10V7z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M6.5 13.5a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
function UserIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.3" />
      <path d="M2 14c0-3 2.5-5 6-5s6 2 6 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
