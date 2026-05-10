/**
 * Vertical landing-page data — single source of truth.
 * Keys match the URL slug under /loesungen/[slug].
 */

export type Vertical = {
  slug: string;
  /** Title used in <h1> + meta title */
  title: string;
  /** Eyebrow tag above the H1 */
  eyebrow: string;
  /** Subhead under the H1 */
  subhead: string;
  /** Meta description (<= 160 chars) */
  metaDescription: string;
  /** Primary keyword cluster (comma-joined for keywords array) */
  keywords: string[];
  /** Audience label for Service schema */
  audience: string;
  /** 4–6 bullets of pain points / use cases */
  problems: string[];
  /** 4–6 bullets of wins */
  benefits: { title: string; desc: string }[];
  /** "Use case" / hero callout — short tag like "Café Loyalty" */
  useCaseLabel: string;
  /** FAQ for FAQPage schema */
  faqs: { question: string; answer: string }[];
};

export const VERTICALS: Record<string, Vertical> = {
  cafes: {
    slug: "cafes",
    title: "Loyalty App für Cafés — Stamped App",
    eyebrow: "Für Cafés & Coffee Shops",
    subhead:
      "Verwandle Laufkundschaft in Stammgäste — mit der digitalen Stempelkarte für dein Café. Per QR-Code stempeln, Belohnungen automatisch freischalten.",
    metaDescription:
      "Stamped App ist die Loyalty App für Cafés: Digitale Stempelkarte, QR-Code Scan, Belohnungen automatisch. Mehr Stammkunden, weniger Aufwand. Jetzt 5 Tage kostenlos testen.",
    keywords: [
      "Loyalty App Café",
      "digitale Stempelkarte Café",
      "Coffee Loyalty App",
      "Stempelkarte App Café",
      "Kundenkarte Café digital",
      "Café Treueprogramm",
      "Stamped App Café",
    ],
    audience: "Café & Coffee Shop Owners",
    useCaseLabel: "Café Loyalty",
    problems: [
      "Papierstempelkarten gehen verloren — und mit ihnen der Kunde",
      "Keine Daten darüber, welcher Gast wie oft kommt",
      "Personalwechsel = Inkonsistenz beim Stempeln",
      "Saisonale Aktionen lassen sich kaum umsetzen",
    ],
    benefits: [
      {
        title: "Stempel per QR-Code",
        desc: "Gast scannt — fertig. In unter 3 Sekunden gestempelt.",
      },
      {
        title: "Belohnungen automatisch",
        desc: "Bei voller Karte schaltet sich die Belohnung sofort frei. Kein manueller Aufwand.",
      },
      {
        title: "Push-Mitteilungen",
        desc: "Aktivieren von ruhenden Gästen mit gezielten Benachrichtigungen — z. B. 'Heute gratis Topping'.",
      },
      {
        title: "Live-Daten",
        desc: "Sieh in Echtzeit, welche Gäste kommen, wann, wie oft — und was am besten zieht.",
      },
    ],
    faqs: [
      {
        question: "Brauche ich Hardware für die Stamped App im Café?",
        answer:
          "Nein. Du brauchst nur den ausgedruckten QR-Code oder ein Tablet mit der Mitarbeiter-Ansicht. Keine Kasse, kein Kassensystem-Integration nötig.",
      },
      {
        question: "Wie viele Stempel pro Karte sind sinnvoll für ein Café?",
        answer:
          "Üblich sind 5 oder 10 Stempel — z. B. 10 Kaffees, danach einer gratis. Das lässt sich flexibel pro Karte einstellen.",
      },
      {
        question: "Funktioniert die Stamped App auch ohne App-Download für Gäste?",
        answer:
          "Ja — Gäste scannen den QR-Code und gelangen direkt zur Stempelkarte im Browser. Optional kann die Stamped App auch installiert werden.",
      },
    ],
  },

  restaurants: {
    slug: "restaurants",
    title: "Loyalty App für Restaurants — Stamped App",
    eyebrow: "Für Restaurants",
    subhead:
      "Mehr Reservierungen, mehr Wiederbesuche, mehr Bewertungen — mit der digitalen Stempelkarte für Restaurants.",
    metaDescription:
      "Stamped App: Loyalty App für Restaurants. Digitale Stempelkarte, automatische Belohnungen, Push-Mitteilungen für Aktionen. DSGVO-konform, ohne Kassen-Integration.",
    keywords: [
      "Loyalty App Restaurant",
      "Restaurant Treueprogramm",
      "digitale Stempelkarte Restaurant",
      "Kundenbindung Restaurant",
      "Restaurant Bonusprogramm",
      "Stamped App Restaurant",
    ],
    audience: "Restaurant Owners & Managers",
    useCaseLabel: "Restaurant Loyalty",
    problems: [
      "Hohe Konkurrenz — Gäste vergleichen vor jedem Besuch",
      "Wenig Wiederkehr ohne aktive Kundenbindung",
      "Bewertungen kommen selten freiwillig",
      "Keine Möglichkeit, gezielt zu Mittag oder Wochentagen zu pushen",
    ],
    benefits: [
      {
        title: "Belohnungen flexibel definieren",
        desc: "Vom kostenlosen Dessert bis zum 10-€-Gutschein — du entscheidest.",
      },
      {
        title: "Aktionen in Echtzeit",
        desc: "'Mittagstisch -20 % heute' — als Push direkt an deine Stammgäste.",
      },
      {
        title: "Mehrere Standorte",
        desc: "Filialen oder Marken zentral verwalten, getrennte Auswertung pro Lokation.",
      },
      {
        title: "Bewertungen aktivieren",
        desc: "Nach Belohnung-Einlösung freundliche Erinnerung an Google-Bewertung — automatisch.",
      },
    ],
    faqs: [
      {
        question: "Kann ich die Stamped App für mehrere Restaurant-Standorte nutzen?",
        answer:
          "Ja. Im Pro-Plan bis zu 3 Standorte, im Premium-Plan unbegrenzte Standorte mit getrennter Auswertung pro Lokation.",
      },
      {
        question: "Lassen sich verschiedene Belohnungsstufen anlegen?",
        answer:
          "Du kannst beliebig viele Stempelkarten pro Restaurant erstellen — z. B. eine kleine Mittagskarte (5 Stempel) und eine große Treuekarte (10 Stempel).",
      },
    ],
  },

  baeckereien: {
    slug: "baeckereien",
    title: "Stempelkarte App für Bäckereien — Stamped App",
    eyebrow: "Für Bäckereien & Konditoreien",
    subhead:
      "Belohne Frühstücks-Stammkunden, aktiviere Wochenend-Aktionen, behalte den Überblick — alles in einer App.",
    metaDescription:
      "Digitale Stempelkarte für Bäckereien: Brötchen-Stempelkarte, Kaffee-Treueprogramm, Wochenend-Aktionen. Stamped App ohne Hardware. Jetzt kostenlos starten.",
    keywords: [
      "Stempelkarte Bäckerei",
      "Bäckerei App",
      "digitale Treuekarte Bäckerei",
      "Brötchen Stempelkarte digital",
      "Kundenbindung Bäckerei",
      "Stamped App Bäckerei",
    ],
    audience: "Bakery & Pastry Shop Owners",
    useCaseLabel: "Bakery Loyalty",
    problems: [
      "Frühe Stoßzeiten — keine Zeit für komplizierte Karten",
      "Stammkunden bekommen oft nichts Besonderes",
      "Sonntagsaktionen verpuffen ohne Reichweite",
      "Bonusprogramme aus Papier sind nicht skalierbar",
    ],
    benefits: [
      {
        title: "10 Brötchen → 1 gratis",
        desc: "Klassische Stempelkarten neu gedacht — schnell beim Bezahlen gescannt.",
      },
      {
        title: "Sonntags-Push",
        desc: "Sonntagsbrötchen-Erinnerung an alle Stammkunden — automatisiert.",
      },
      {
        title: "Saisonale Belohnungen",
        desc: "Adventszeit, Ostern, Sommer — Aktionen einfach umsetzen, ohne neue Karten zu drucken.",
      },
      {
        title: "Daten zur Tageszeit",
        desc: "Erfahre, wann deine Stammgäste kommen — und plane Personal entsprechend.",
      },
    ],
    faqs: [
      {
        question: "Wie schnell geht das Stempeln in der Bäckerei?",
        answer:
          "Etwa 3 Sekunden: Gast zeigt seinen QR-Code, Mitarbeiter scannt mit Tablet oder Smartphone — fertig.",
      },
      {
        question: "Können wir mehrere Stempelkarten parallel anbieten?",
        answer:
          "Ja — z. B. eine Brötchen-Karte und eine Kaffee-Karte. Beide laufen unabhängig nebeneinander.",
      },
    ],
  },

  friseure: {
    slug: "friseure",
    title: "Kundenkarten App für Friseure — Stamped App",
    eyebrow: "Für Friseure & Barbershops",
    subhead:
      "Aus Walk-Ins werden Stammkunden — mit der digitalen Kundenkarte für Friseursalons und Barbershops.",
    metaDescription:
      "Stamped App ist die Kundenkarten App für Friseure & Barbershops: digitale Stempelkarte, Belohnungen wie 10. Schnitt gratis, automatische Erinnerungen. Jetzt kostenlos testen.",
    keywords: [
      "Kundenkarten App Friseur",
      "Barbershop App",
      "Friseur Treueprogramm",
      "digitale Stempelkarte Friseur",
      "Friseursalon App",
      "Stamped App Barber",
    ],
    audience: "Hair Salons & Barbershops",
    useCaseLabel: "Hair & Barber Loyalty",
    problems: [
      "Kunden wechseln zur Konkurrenz, wenn ein Slot fehlt",
      "Erinnerungen an Termine erfolgen meist manuell",
      "Bonusprogramme auf Papier wirken altmodisch",
      "Keine Daten zu Cut-Rhythmus pro Kunde",
    ],
    benefits: [
      {
        title: "10 Schnitte = 1 gratis",
        desc: "Klassische Loyalty-Mechanik, modern umgesetzt.",
      },
      {
        title: "Cut-Reminder per Push",
        desc: "Erinnerung 4–6 Wochen nach letztem Termin — automatisch.",
      },
      {
        title: "Geburtstags-Belohnung",
        desc: "Persönliche Aktion am Geburtstag deines Kunden.",
      },
      {
        title: "Bewertungs-Boost",
        desc: "Nach jedem 3. Besuch automatische Bitte um Google-Bewertung.",
      },
    ],
    faqs: [
      {
        question: "Wie passt die Stamped App in den Friseuralltag?",
        answer:
          "Beim Bezahlen scannt der Mitarbeiter den QR-Code des Kunden — kein zusätzlicher Workflow, kein Aufwand.",
      },
      {
        question: "Kann ich verschiedene Services mit unterschiedlichen Stempeln verbinden?",
        answer:
          "Ja, du kannst eigene Karten für Cuts, Bart, Färben oder Komplettpakete anlegen.",
      },
    ],
  },

  "beauty-salons": {
    slug: "beauty-salons",
    title: "Loyalty App für Beauty Salons — Stamped App",
    eyebrow: "Für Kosmetik- & Beauty-Studios",
    subhead:
      "Premium-Kundenbindung für Beauty-Studios — digitale Stempelkarten, Treuepunkte und automatisierte Belohnungen.",
    metaDescription:
      "Stamped App: die Loyalty App für Beauty Salons & Kosmetikstudios. Premium-Kundenkarten digital, automatische Belohnungen, Termin-Erinnerungen. Jetzt 5 Tage kostenlos.",
    keywords: [
      "Beauty Salon Loyalty App",
      "Kosmetikstudio App",
      "Loyalty App Beauty",
      "digitale Kundenkarte Kosmetik",
      "Stamped App Beauty",
      "Beauty Salon Stempelkarte",
    ],
    audience: "Beauty Salons & Cosmetic Studios",
    useCaseLabel: "Beauty Loyalty",
    problems: [
      "Hochpreisige Treatments → wenige Berührungspunkte mit Kunden",
      "Wettbewerb über Erlebnis, nicht über Preis",
      "Wiederbesuch-Frequenz schwer zu steuern",
      "Empfehlungen passieren zufällig statt gesteuert",
    ],
    benefits: [
      {
        title: "Behandlungs-Stempelkarte",
        desc: "10. Behandlung als Bonus oder Upgrade — automatisiert.",
      },
      {
        title: "Premium-Look",
        desc: "Eigenes Branding, eigene Farben — die Karte passt zu deiner Marke.",
      },
      {
        title: "Empfehlungs-Belohnung",
        desc: "Stammkunden bringen neue Kunden — beide werden belohnt.",
      },
      {
        title: "DSGVO-konform",
        desc: "Sensible Kundendaten bleiben auf europäischen Servern. Volle Compliance.",
      },
    ],
    faqs: [
      {
        question: "Lässt sich das Branding der Karten anpassen?",
        answer:
          "Ja — Logo, Farben und Bildwelt der Stempelkarten kannst du individuell auf deine Marke anpassen.",
      },
      {
        question: "Sind die Kundendaten DSGVO-konform gespeichert?",
        answer:
          "Alle Daten werden ausschließlich auf europäischen Servern verarbeitet — Stamped ist vollständig DSGVO-konform.",
      },
    ],
  },

  fitnessstudios: {
    slug: "fitnessstudios",
    title: "Loyalty App für Fitnessstudios — Stamped App",
    eyebrow: "Für Fitnessstudios & Boutique-Gyms",
    subhead:
      "Belohne Konsistenz statt nur Mitgliedschaft — mit der digitalen Stempelkarte für Fitnessstudios und Boutique-Gyms.",
    metaDescription:
      "Stamped App: Loyalty App für Fitnessstudios & Gyms. Workout-Stempelkarte, Streak-Belohnungen, Push-Reminder. Mehr aktive Mitglieder, weniger Karteileichen.",
    keywords: [
      "Loyalty App Fitnessstudio",
      "Gym App Loyalty",
      "Fitnessstudio Treueprogramm",
      "Workout Stempelkarte",
      "Stamped App Fitness",
      "Boutique Gym Loyalty",
    ],
    audience: "Fitness Studios & Boutique Gyms",
    useCaseLabel: "Fitness Loyalty",
    problems: [
      "Mitgliedschaften verpuffen ohne Engagement",
      "Karteileichen senken die Wahrnehmung der Auslastung",
      "Wenig Anreiz für Konsistenz nach den ersten Wochen",
      "Feedback-Loop mit Mitgliedern ist schwach",
    ],
    benefits: [
      {
        title: "Workout-Streaks",
        desc: "Belohne 10 Workouts in 30 Tagen — automatisch erkannt.",
      },
      {
        title: "Class-Stempelkarten",
        desc: "Eigene Karten pro Kurs (Yoga, HIIT, Spinning) — gezielte Mechanik.",
      },
      {
        title: "Reaktivierung",
        desc: "Push-Reminder nach 7 Tagen Inaktivität — bringt Karteileichen zurück.",
      },
      {
        title: "Mitglieds-Insights",
        desc: "Sieh, welche Kurse und Zeiten am besten ziehen.",
      },
    ],
    faqs: [
      {
        question: "Brauche ich eine Schnittstelle zu meiner Studiomanagement-Software?",
        answer:
          "Nein — die Stamped App läuft autark als ergänzendes Loyalty-Layer. Eine API für Schnittstellen ist optional verfügbar.",
      },
      {
        question: "Funktioniert das auch für Class-basierte Boutique-Gyms?",
        answer:
          "Sehr gut sogar — du kannst pro Kurs eine eigene Stempelkarte mit eigenen Belohnungen anlegen.",
      },
    ],
  },

  kleinunternehmen: {
    slug: "kleinunternehmen",
    title: "Loyalty App für Kleinunternehmen — Stamped App",
    eyebrow: "Für kleine Betriebe & lokale Geschäfte",
    subhead:
      "Eine Stempelkarte für jedes lokale Geschäft — Buchläden, Eisdielen, Reinigung, Imbiss. Einfach, digital, ohne Hardware.",
    metaDescription:
      "Stamped App: Loyalty App für Kleinunternehmen & lokale Betriebe. Digitale Stempelkarte ohne Hardware. Mehr Stammkunden, professioneller Auftritt. Jetzt kostenlos.",
    keywords: [
      "Loyalty App Kleinunternehmen",
      "Kundenbindung lokales Geschäft",
      "digitale Stempelkarte kleines Geschäft",
      "Loyalty Programm Einzelhandel",
      "Stamped App lokal",
    ],
    audience: "Small Businesses & Local Shops",
    useCaseLabel: "Small Business Loyalty",
    problems: [
      "Werbebudgets sind klein — Mundpropaganda zählt",
      "Konkurrenz mit Ketten ohne digitale Vorteile",
      "Stammkunden werden selten aktiv belohnt",
      "Keine Daten über Wiederholungsbesuche",
    ],
    benefits: [
      {
        title: "Setup in 10 Minuten",
        desc: "Logo hochladen, Belohnung definieren, QR-Code drucken — fertig.",
      },
      {
        title: "Kein Vertrag",
        desc: "Monatlich kündbar. Klein anfangen, bei Bedarf upgraden.",
      },
      {
        title: "Branding inklusive",
        desc: "Karten in deinen Farben, mit deinem Logo — wirkt wie eine eigene App.",
      },
      {
        title: "Lokale Reichweite",
        desc: "Kunden entdecken dich in der Stamped-App-Karte 'In deiner Nähe'.",
      },
    ],
    faqs: [
      {
        question: "Was kostet die Stamped App für kleine Betriebe?",
        answer:
          "Es gibt einen kostenlosen 5-Tage-Test. Danach starten Pläne ab 19 € / Monat — ohne Setup-Gebühren.",
      },
      {
        question: "Funktioniert die Stamped App auch ohne Internet im Laden?",
        answer:
          "Der Stempelvorgang braucht eine Internetverbindung. Mobiles Datennetz reicht aber völlig aus — keine spezielle Hardware nötig.",
      },
    ],
  },
};

export const VERTICAL_SLUGS = Object.keys(VERTICALS);
