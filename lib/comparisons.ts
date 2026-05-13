/**
 * Comparison-page data — alternative & vs-keyword targeting.
 * Each entry produces /vergleich/[slug] with a real comparison table + FAQ.
 */

export type Comparison = {
  slug: string;
  title: string; // page H1 + meta title
  metaDescription: string;
  competitorName: string; // "Papier-Stempelkarte", "Payback", ...
  competitorShort: string;
  intro: string; // 2-3 sentences
  /** Comparison rows: feature × Stamped vs competitor */
  rows: { feature: string; stamped: string; competitor: string }[];
  /** Bullet list of why Stamped wins */
  whyStamped: string[];
  /** Honest acknowledgement where competitor has a point */
  whenCompetitor: string;
  faqs: { question: string; answer: string }[];
  keywords: string[];
};

export const COMPARISONS: Record<string, Comparison> = {
  "stamped-vs-papier-stempelkarte": {
    slug: "stamped-vs-papier-stempelkarte",
    title: "Stamped App vs. Papier-Stempelkarte, der ehrliche Vergleich",
    metaDescription: "Stamped App vs. Papier-Stempelkarte: Verlustquote, Kosten, Daten, Hygiene und Stammkundenbindung im direkten Vergleich. Für Cafés und Bäckereien.",
    competitorName: "Papier-Stempelkarte",
    competitorShort: "Papier",
    intro:
      "Die Papier-Stempelkarte ist seit Jahrzehnten Standard, aber sie zeigt 2026 ihre Grenzen. Wir vergleichen ehrlich, wann sich der Wechsel zu Stamped lohnt und wann Papier tatsächlich noch Sinn ergibt.",
    rows: [
      { feature: "Verlustquote", stamped: "Praktisch 0%, Karte lebt in der App", competitor: "Bis zu 60% in 3 Wochen" },
      { feature: "Setup-Aufwand", stamped: "10 Minuten, ohne Hardware", competitor: "Drucken, lagern, ausgeben" },
      { feature: "Laufende Kosten", stamped: "Ab 19 € / Monat", competitor: "Druckkosten + Lagerung + Personal" },
      { feature: "Daten", stamped: "Echtzeit, Wiederbesuchsrate, Tageszeit-Analyse", competitor: "Keine" },
      { feature: "Hygiene", stamped: "Kontaktlos per QR-Code", competitor: "Geht durch viele Hände" },
      { feature: "Aktionen / Push", stamped: "Push-Mitteilungen an Stammkunden", competitor: "Nicht möglich" },
      { feature: "Belohnungs-Auslösung", stamped: "Automatisch bei voller Karte", competitor: "Manuell beim Personal" },
      { feature: "Branding", stamped: "Logo, Farben, eigene Marke", competitor: "Druckdesign einmalig" },
      { feature: "Mehrere Standorte", stamped: "Zentral verwaltbar", competitor: "Pro Standort separat" },
      { feature: "Image / Wirkung", stamped: "Modern, professionell", competitor: "Wirkt altmodisch" },
    ],
    whyStamped: [
      "Karten gehen nicht verloren, denn sie leben im Smartphone des Gastes.",
      "Du siehst zum ersten Mal echte Daten: wer kommt wie oft, wann, wofür.",
      "Aktionen lassen sich in Minuten umsetzen, ohne neue Karten zu drucken.",
      "Belohnungen schalten sich automatisch frei, kein Diskussionsbedarf am Tresen.",
    ],
    whenCompetitor:
      "Wenn dein Betrieb null Internet hat, deine Stammkundschaft kein Smartphone benutzt und du grundsätzlich keine Daten erheben willst, dann bleibt Papier eine Option. Für 99% aller Cafés, Bäckereien und Restaurants ist Stamped 2026 jedoch die bessere Wahl.",
    faqs: [
      {
        question: "Lohnt sich der Wechsel von Papier zu Stamped finanziell?",
        answer:
          "In den meisten Fällen ja: Druck-, Lager- und Personal-Kosten der Papierkarte plus die unsichtbaren Verluste durch entgangene Wiederkäufe übersteigen schnell die monatlichen 19 € der Stamped App.",
      },
      {
        question: "Verliere ich Stammkunden, die ihre Papierkarten halb voll haben?",
        answer:
          "Nein. Du kannst eine Übergangsphase einrichten, in der bestehende Stempel auf der digitalen Karte gutgeschrieben werden. Wir empfehlen 4 Wochen Parallelbetrieb.",
      },
      {
        question: "Funktioniert Stamped auch für ältere Stammkundschaft?",
        answer:
          "Ja. Stamped lässt sich ohne App-Download nutzen: QR-Code scannen, fertig. Der Browser des Smartphones reicht.",
      },
    ],
    keywords: [
      "Stamped vs Papier-Stempelkarte",
      "Papier-Stempelkarte digital ersetzen",
      "Stempelkarte Papier vs digital",
      "digitale Stempelkarte Vergleich",
    ],
  },

  "stamped-vs-payback": {
    slug: "stamped-vs-payback",
    title: "Stamped App vs. Payback, was passt für deinen Betrieb?",
    metaDescription:
      "Stamped App vs. Payback: Wann lohnt sich ein eigenes Loyalty-System statt Payback? Direkter Vergleich für Cafés, Bäckereien und kleine Betriebe.",
    competitorName: "Payback",
    competitorShort: "Payback",
    intro:
      "Payback ist Deutschlands größtes Loyalty-Netzwerk, aber für kleine Betriebe oft die falsche Wahl. Wir vergleichen, wann eine eigene Loyalty-App wie Stamped die bessere Lösung ist.",
    rows: [
      { feature: "Eigenes Branding", stamped: "Volle Kontrolle, dein Logo, deine Farben", competitor: "Payback-Branding dominiert" },
      { feature: "Eigene Kundenbeziehung", stamped: "Direkt, exklusiv", competitor: "Geteilt mit allen Payback-Partnern" },
      { feature: "Provisions-Modell", stamped: "Pauschale ab 19 € / Monat", competitor: "Provision pro Punkt + Setup-Aufwand" },
      { feature: "Aktivierung neuer Stammkunden", stamped: "Push direkt an deine Gäste", competitor: "Über Payback-Newsletter, gemischt" },
      { feature: "Setup-Komplexität", stamped: "10 Minuten, ohne Vertrag", competitor: "Längere Vertrags- und Onboarding-Phase" },
      { feature: "Daten-Eigentum", stamped: "Du besitzt die Daten", competitor: "Gehören dem Netzwerk" },
      { feature: "Mindestumsatz", stamped: "Kein Mindestumsatz nötig", competitor: "Größere Betriebe bevorzugt" },
      { feature: "Image", stamped: "Modern, indie, persönlich", competitor: "Mainstream-Bonusprogramm" },
    ],
    whyStamped: [
      "Du behältst die Kundenbeziehung statt sie zu teilen.",
      "Keine Provisionsmodelle pro eingelöstem Punkt.",
      "Push-Mitteilungen gehen direkt an deine Stammgäste, nicht an Payback-Newsletter.",
      "Branding bleibt deine Marke statt Payback-rot.",
    ],
    whenCompetitor:
      "Wenn dein Betrieb in einem großen Einzelhandels-Mix wie einem Einkaufszentrum sitzt und du Payback-Zwangskundschaft mit minimalem Aufwand bedienen willst, kann Payback funktionieren. Für eigene Cafés und kleine Betriebe ist Stamped fast immer die strategisch bessere Wahl.",
    faqs: [
      {
        question: "Kann ich beides parallel laufen lassen, Payback und Stamped?",
        answer:
          "Technisch ja, praktisch verwirrt es Stammkunden. Wir empfehlen, sich auf eines zu fokussieren, in der Regel auf das eigene Loyalty-Programm.",
      },
      {
        question: "Was passiert mit bestehenden Payback-Kunden?",
        answer:
          "Lade sie aktiv ein, auf Stamped zu wechseln, mit einem kleinen Begrüßungsbonus. Erfahrungsgemäß wechseln die treuesten 30-50% binnen 4 Wochen.",
      },
    ],
    keywords: [
      "Stamped vs Payback",
      "Payback Alternative kleine Betriebe",
      "Payback vs eigene Loyalty App",
      "Loyalty App statt Payback",
    ],
  },

  "stamped-vs-deutschlandcard": {
    slug: "stamped-vs-deutschlandcard",
    title: "Stamped App vs. DeutschlandCard, Vergleich für Gastronomie",
    metaDescription:
      "Stamped App vs. DeutschlandCard: Welche Loyalty-Lösung passt zu deinem Café, Restaurant oder kleinen Betrieb? Direkter Funktionsvergleich.",
    competitorName: "DeutschlandCard",
    competitorShort: "DeutschlandCard",
    intro:
      "DeutschlandCard ist eine bekannte Multipartner-Karte, aber für die meisten kleinen Cafés, Bäckereien und Restaurants ist eine eigene Lösung wie Stamped passender. Hier der Vergleich.",
    rows: [
      { feature: "Eigene Marke", stamped: "Vollständig eigenes Branding", competitor: "DeutschlandCard-Branding" },
      { feature: "Kundenbeziehung", stamped: "Direkt, ohne Mittelsmann", competitor: "Über das Netzwerk" },
      { feature: "Push-Mitteilungen", stamped: "Inklusive, an deine Gäste", competitor: "Über Multipartner-Newsletter" },
      { feature: "Setup-Aufwand", stamped: "Sofort startklar", competitor: "Längerer Onboarding-Prozess" },
      { feature: "Kostenmodell", stamped: "Transparente monatliche Pauschale", competitor: "Provisionsmodell" },
      { feature: "Daten-Hoheit", stamped: "100% bei dir", competitor: "Geteilt im Netzwerk" },
    ],
    whyStamped: [
      "Eigene Marke statt geteilter Loyalty-Programm.",
      "Direkte Kommunikation mit Stammkunden.",
      "Faires monatliches Pricing statt Provision pro Einlösung.",
      "Volle Kontrolle über deine Stammkundendaten.",
    ],
    whenCompetitor:
      "Wenn du Teil einer großen Einzelhandelskette bist oder bereits Stammkunden überwiegend über Multipartner-Karten gewinnst, kann DeutschlandCard sinnvoll bleiben. Für eigenständige Gastronomie ist Stamped meist die bessere Wahl.",
    faqs: [
      {
        question: "Sind die Conversion-Raten bei einer eigenen Loyalty-App höher?",
        answer:
          "In der Praxis ja. Eigene Apps erreichen 30-50% höhere Wiederbesuchs-Raten, weil die Kundenbeziehung direkter und persönlicher ist.",
      },
    ],
    keywords: [
      "Stamped vs DeutschlandCard",
      "DeutschlandCard Alternative Café",
      "Loyalty Programm Gastronomie",
    ],
  },

  "stempelkarte-app-vergleich": {
    slug: "stempelkarte-app-vergleich",
    title: "Stempelkarte-App Vergleich 2026, das musst du wissen",
    metaDescription:
      "Stempelkarte-App Vergleich 2026: Worauf achten, welche Funktionen brauchen Cafés und Bäckereien wirklich? Mit Empfehlung für Stamped.",
    competitorName: "Andere Stempelkarten-Apps",
    competitorShort: "Andere Apps",
    intro:
      "Es gibt mehrere Stempelkarten-Apps am Markt. Wir zeigen, worauf du achten musst und warum Stamped speziell für deutsche Gastronomie und kleine Betriebe optimiert ist.",
    rows: [
      { feature: "DSGVO-konform", stamped: "100%, EU-Server", competitor: "Oft US-Hosting" },
      { feature: "Sprache", stamped: "Voll auf Deutsch", competitor: "Häufig nur Englisch" },
      { feature: "Support", stamped: "Deutscher Support", competitor: "International, oft Englisch" },
      { feature: "Branchenfokus", stamped: "Gastronomie + lokale Betriebe", competitor: "Meist generisch" },
      { feature: "Setup", stamped: "10 Minuten, ohne Hardware", competitor: "Variiert, oft komplex" },
      { feature: "Pricing", stamped: "Transparent, ab 19 €", competitor: "Oft intransparente Modelle" },
      { feature: "Branding", stamped: "Eigenes Branding inklusive", competitor: "Oft App-Branding dominant" },
    ],
    whyStamped: [
      "DSGVO ist nicht optional in Deutschland, Stamped erfüllt sie nativ.",
      "Deutscher Support spart Zeit bei Onboarding und Fragen.",
      "Gastro-spezifische Templates für Café, Restaurant, Bäckerei, Bar, Imbiss und Eisdiele.",
      "Ehrliche Pauschale statt versteckter Transaktionsgebühren.",
    ],
    whenCompetitor:
      "Wenn dein Betrieb international agiert und du eine englischsprachige Lösung brauchst, gibt es Alternativen. Für deutsche Cafés, Restaurants, Bäckereien und weitere Gastro-Betriebe ist Stamped die optimierte Wahl.",
    faqs: [
      {
        question: "Was unterscheidet Stamped von internationalen Loyalty-Apps?",
        answer:
          "Drei Dinge: deutscher Support, native DSGVO-Konformität auf EU-Servern, und Templates, die für deutsche Gastronomie-Realität gebaut sind.",
      },
      {
        question: "Wie lange dauert der Wechsel von einer anderen Stempelkarten-App zu Stamped?",
        answer:
          "Setup ist in 10 Minuten erledigt. Migration bestehender Stammkundendaten begleiten wir auf Wunsch persönlich.",
      },
    ],
    keywords: [
      "Stempelkarte App Vergleich",
      "beste Stempelkarten App",
      "Stempelkarten App Test",
      "Loyalty App Vergleich",
    ],
  },

  "loyalty-app-vergleich": {
    slug: "loyalty-app-vergleich",
    title: "Loyalty-App Vergleich für die Gastronomie 2026",
    metaDescription:
      "Loyalty-App Vergleich für die Gastronomie: Welche Loyalty-Lösung passt zu Cafés, Restaurants und kleinen Betrieben? Funktionen, Preise, Empfehlungen.",
    competitorName: "Klassische Loyalty-Software",
    competitorShort: "Loyalty-Software",
    intro:
      "Der Markt für Loyalty-Apps ist groß, die Auswahl unübersichtlich. Wir zeigen, worauf du beim Vergleich achten solltest und warum Stamped speziell für die deutsche Gastronomie gemacht ist.",
    rows: [
      { feature: "Zielgruppe", stamped: "Gastronomie + kleine Betriebe", competitor: "Oft Enterprise-Fokus" },
      { feature: "Onboarding", stamped: "Self-Service, 10 Minuten", competitor: "Oft mit Beratungsphase" },
      { feature: "Mindestvertragslaufzeit", stamped: "Monatlich kündbar", competitor: "Oft 12-24 Monate" },
      { feature: "Mehrere Standorte", stamped: "Im Pro-Plan inkludiert", competitor: "Häufig Aufpreis" },
      { feature: "DSGVO", stamped: "Native, EU-Hosting", competitor: "Variiert" },
      { feature: "API / Integrationen", stamped: "Optional verfügbar", competitor: "Oft Pflicht-Setup" },
    ],
    whyStamped: [
      "Sofort einsatzbereit ohne Beraterstunden.",
      "Kein Mindestvertrag, monatlich kündbar.",
      "Pricing skaliert fair mit deinem Betrieb.",
      "Branchenwissen für Gastronomie eingebaut.",
    ],
    whenCompetitor:
      "Für Großketten mit komplexen Kassenintegrationen und API-Anbindung kann eine klassische Enterprise-Loyalty-Lösung Sinn ergeben. Für 99% aller Cafés, Restaurants und kleinen Betriebe ist Stamped die schnellere und günstigere Wahl.",
    faqs: [
      {
        question: "Welche Loyalty-App ist die beste für Cafés in Deutschland?",
        answer:
          "Für die meisten Cafés in Deutschland ist Stamped die optimale Wahl: deutsche Spracherfahrung, DSGVO-Konformität, Setup in 10 Minuten, transparente Preise.",
      },
      {
        question: "Was kostet eine Loyalty-App für kleine Betriebe im Schnitt?",
        answer:
          "Marktpreise liegen zwischen 10 und 80 € pro Monat, abhängig von Funktionsumfang und Setup. Stamped startet bei 19 € pro Monat im Pro-Plan, Premium ab 34 €.",
      },
    ],
    keywords: [
      "Loyalty App Vergleich",
      "beste Loyalty App Gastronomie",
      "Loyalty Software Vergleich",
      "Loyalty App Test 2026",
    ],
  },
};

export const COMPARISON_SLUGS = Object.keys(COMPARISONS);
