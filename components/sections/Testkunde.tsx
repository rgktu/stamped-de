"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const perks = [
  { title: "Mitgestalten", desc: "Ihre Erfahrungen prägen die Roadmap, Sie entscheiden mit, was als Nächstes gebaut wird." },
  { title: "Lebenslang vergünstigt", desc: "Testpartner sichern sich dauerhaft reduzierte Konditionen, sobald Stamped offiziell startet." },
  { title: "Persönlicher Kontakt", desc: "Direkter Draht zum Gründerteam, kein Ticket-System, keine Wartezeit." },
];

type ApplicantType = "business" | "customer";

type PlaceResult = {
  name: string;
  address: string;
  displayName: string;
  category: string;
};

export default function Testkunde() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [restaurant, setRestaurant] = useState("");
  const [applicantType, setApplicantType] = useState<ApplicantType>("business");
  const [selectedPlace, setSelectedPlace] = useState<PlaceResult | null>(null);
  const [placeResults, setPlaceResults] = useState<PlaceResult[]>([]);
  const [searchingPlaces, setSearchingPlaces] = useState(false);
  const [placeError, setPlaceError] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (applicantType !== "business") {
      return;
    }

    const query = restaurant.trim();

    if (query.length < 3 || selectedPlace?.displayName === query) {
      return;
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      setSearchingPlaces(true);
      setPlaceError("");

      try {
        const response = await fetch(`/api/place-search?q=${encodeURIComponent(query)}`, {
          signal: controller.signal,
        });
        const result = (await response.json()) as {
          ok?: boolean;
          error?: string;
          results?: PlaceResult[];
        };

        if (!response.ok || !result.ok) {
          throw new Error(result.error || "Die Geschäftssuche ist gerade nicht erreichbar.");
        }

        setPlaceResults(result.results || []);
      } catch (searchError) {
        if (searchError instanceof DOMException && searchError.name === "AbortError") {
          return;
        }

        setPlaceResults([]);
        setPlaceError(
          searchError instanceof Error
            ? searchError.message
            : "Die Geschäftssuche ist gerade nicht erreichbar.",
        );
      } finally {
        setSearchingPlaces(false);
      }
    }, 450);

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [applicantType, restaurant, selectedPlace]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData(e.currentTarget);
    const payload = {
      applicantType,
      name: String(form.get("name") || ""),
      restaurant: applicantType === "business" ? selectedPlace?.name || restaurant : "",
      businessAddress: applicantType === "business" ? selectedPlace?.address || "" : "",
      placeDisplayName: applicantType === "business" ? selectedPlace?.displayName || "" : "",
      email: String(form.get("email") || ""),
      privacyAccepted: form.get("privacyAccepted") === "on",
      website: String(form.get("website") || ""),
    };

    if (applicantType === "business" && !selectedPlace) {
      setError("Bitte wählen Sie Ihr Geschäft aus der Suche aus.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/testkunde", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Die Anfrage konnte nicht gesendet werden.");
      }

      setSent(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Die Anfrage konnte nicht gesendet werden.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="testkunde"
      className="relative py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #FBF4E8 0%, #F4E9D6 60%, #ECDCC0 100%)",
      }}
    >
      {/* Soft warm glow accents */}
      <div className="absolute -top-40 -left-32 w-[520px] h-[520px] bg-coffee-300/35 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-20 w-[480px] h-[480px] bg-coffee-200/40 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Left: Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-cream-50/80 text-coffee-700 border border-coffee-300/40 backdrop-blur-sm shadow-sm mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Limitierte Plätze · Frühphase
            </span>

            <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-coffee-950 leading-[1.05] tracking-[-0.02em] mb-6">
              Gemeinsam mit
              <br />
              <span className="gradient-text">unseren Testkunden.</span>
            </h2>

            <p className="text-coffee-700/80 text-lg leading-relaxed mb-8 max-w-lg">
              Weil wir Stamped nicht nur <em className="not-italic font-semibold text-coffee-900">für</em> Gastronomie entwickeln, sondern <em className="not-italic font-semibold text-coffee-900">gemeinsam mit ihr</em>, prägt Ihre Stimme jede Funktion vom QR-Code bis zur digitalen Stempelkarte.
            </p>

            <div className="space-y-5">
              {perks.map((perk, i) => (
                <motion.div
                  key={perk.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-coffee-700 flex items-center justify-center text-cream-50 mt-0.5 shadow-warm">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M3 7l3 3 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-coffee-900 font-semibold text-base mb-1">{perk.title}</div>
                    <p className="text-coffee-800/80 text-sm leading-relaxed">{perk.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Application card (glassmorphism) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            className="relative"
          >
            {/* Decorative behind */}
            <div className="absolute -inset-4 bg-gradient-to-br from-cream-50/40 via-transparent to-coffee-300/20 rounded-[2rem] blur-2xl pointer-events-none" />

            <div className="relative glass-cream rounded-3xl p-8 md:p-10">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-coffee-700 flex items-center justify-center mx-auto mb-5 shadow-warm-lg">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M6 14l6 6 10-10" stroke="#FBF4E8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="text-coffee-950 text-2xl font-bold mb-2">Willkommen an Bord.</div>
                  <p className="text-coffee-800/85 text-sm leading-relaxed max-w-sm mx-auto">
                    Wir melden uns persönlich innerhalb von 48 Stunden, und besprechen die nächsten Schritte mit Ihnen.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="mb-6">
                    <div className="text-coffee-950 text-2xl font-bold mb-2 tracking-tight">Testkunde werden.</div>
                    <p className="text-coffee-800/80 text-sm leading-relaxed">
                      Wählen Sie aus, ob Sie Stamped als Geschäft oder als Kunde testen möchten.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-coffee-700/80 text-xs font-semibold uppercase tracking-widest mb-2">
                        Ich möchte testen als
                      </label>
                      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-coffee-300/40 bg-cream-50/55 p-1">
                        {[
                          { value: "business", label: "Geschäft" },
                          { value: "customer", label: "Kunde" },
                        ].map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => {
                              setApplicantType(option.value as ApplicantType);
                              setError("");
                              setPlaceError("");
                              setPlaceResults([]);
                              setSelectedPlace(null);
                              if (option.value === "customer") {
                                setRestaurant("");
                              }
                            }}
                            className={`rounded-xl px-4 py-3 text-sm font-bold transition-all ${
                              applicantType === option.value
                                ? "bg-coffee-900 text-cream-50 shadow-warm"
                                : "text-coffee-800 hover:bg-cream-50"
                            }`}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-coffee-700/80 text-xs font-semibold uppercase tracking-widest mb-2">
                        Ihr Name
                      </label>
                      <input
                        name="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="Max Mustermann"
                        className="w-full px-4 py-3 bg-cream-50/70 border border-coffee-300/40 rounded-xl text-coffee-950 text-sm placeholder:text-coffee-500/50 focus:outline-none focus:border-coffee-700 focus:ring-2 focus:ring-coffee-700/15 transition-all"
                      />
                    </div>

                    {applicantType === "business" && (
                      <div className="relative">
                        <label className="block text-coffee-700/80 text-xs font-semibold uppercase tracking-widest mb-2">
                          Geschäft weltweit suchen
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            value={restaurant}
                            onChange={(e) => {
                              const value = e.target.value;

                              setRestaurant(value);
                              setSelectedPlace(null);
                              setPlaceError("");

                              if (value.trim().length < 3) {
                                setPlaceResults([]);
                              }
                            }}
                            required
                            placeholder="z. B. Café Central Frankfurt, MA'LOA Skyline Plaza"
                            className="w-full px-4 py-3 pr-11 bg-cream-50/70 border border-coffee-300/40 rounded-xl text-coffee-950 text-sm placeholder:text-coffee-500/50 focus:outline-none focus:border-coffee-700 focus:ring-2 focus:ring-coffee-700/15 transition-all"
                          />
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-coffee-600">
                            {searchingPlaces ? (
                              <span className="block h-4 w-4 rounded-full border-2 border-coffee-300 border-t-coffee-800 animate-spin" />
                            ) : (
                              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                                <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.7" />
                                <path d="M13 13l4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                              </svg>
                            )}
                          </div>
                        </div>

                        {selectedPlace && (
                          <div className="mt-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
                            Ausgewählt: <strong>{selectedPlace.name}</strong>
                            <span className="block text-emerald-800/80">{selectedPlace.address}</span>
                          </div>
                        )}

                        {!selectedPlace && placeResults.length > 0 && (
                          <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-coffee-200 bg-cream-50 shadow-[0_18px_45px_rgba(91,58,41,.16)]">
                            {placeResults.map((place) => (
                              <button
                                key={place.displayName}
                                type="button"
                                onClick={() => {
                                  setSelectedPlace(place);
                                  setRestaurant(place.displayName);
                                  setPlaceResults([]);
                                  setPlaceError("");
                                }}
                                className="block w-full border-b border-coffee-100 px-4 py-3 text-left last:border-b-0 hover:bg-coffee-50 transition-colors"
                              >
                                <span className="block text-sm font-bold text-coffee-950">
                                  {place.name}
                                </span>
                                <span className="mt-0.5 block text-xs leading-relaxed text-coffee-700/80">
                                  {place.address}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}

                        {placeError && (
                          <p className="mt-2 text-xs font-medium text-red-800">{placeError}</p>
                        )}

                        <p className="mt-2 text-xs text-coffee-700/75">
                          Die ausgewählte Adresse wird automatisch in unserer internen Anfrage angezeigt.
                        </p>
                      </div>
                    )}

                    <div>
                      <label className="block text-coffee-700/80 text-xs font-semibold uppercase tracking-widest mb-2">
                        E-Mail
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="max@cafe-beispiel.de"
                        className="w-full px-4 py-3 bg-cream-50/70 border border-coffee-300/40 rounded-xl text-coffee-950 text-sm placeholder:text-coffee-500/50 focus:outline-none focus:border-coffee-700 focus:ring-2 focus:ring-coffee-700/15 transition-all"
                      />
                    </div>
                  </div>

                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <label className="mt-5 flex items-start gap-3 rounded-2xl border border-coffee-300/40 bg-cream-50/70 px-4 py-4 text-sm leading-relaxed text-coffee-800/85">
                    <input
                      type="checkbox"
                      name="privacyAccepted"
                      required
                      className="mt-1 h-4 w-4 rounded border-coffee-300 accent-coffee-800"
                    />
                    <span>
                      Ich habe die{" "}
                      <a href="/datenschutz" className="font-semibold text-coffee-800 underline">
                        Datenschutzhinweise für Testkunden
                      </a>{" "}
                      gelesen und bin damit einverstanden, dass Stamped meine
                      Angaben zur Bearbeitung der Testkunden-Anfrage verarbeitet.
                    </span>
                  </label>

                  {error && (
                    <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3.5 bg-coffee-900 hover:bg-coffee-950 text-cream-50 font-semibold rounded-xl btn-glow-primary hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                  >
                    {loading ? "Wird gesendet..." : "Anfrage senden"}
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  <p className="mt-4 text-center text-coffee-700/85 text-xs">
                    Keine Verpflichtung. Keine Kreditkarte. Nur ein erstes Gespräch.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
