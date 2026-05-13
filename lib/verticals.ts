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
    metaDescription: "Digitale Stempelkarte für Cafés & Coffee Shops: Gewinne mehr Stammkunden mit der Stamped App. Einfaches Sammeln per QR-Code und automatische Belohnungen.",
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
    metaDescription: "Stamped App: Die Loyalty App für Restaurants. Digitale Stempelkarte, automatische Belohnungen, Push-Mitteilungen. DSGVO-konform, ohne Kassen-Integration.",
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
    metaDescription: "Die digitale Stempelkarte für Bäckereien & Konditoreien. Steigern Sie Ihren Umsatz mit Brötchen-Treuekarten und automatischen Push-Aktionen ohne extra Hardware.",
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

  bars: {
    slug: "bars",
    title: "Digitale Stempelkarte für Bars — Stamped App",
    eyebrow: "Für Bars & Lounges",
    subhead:
      "Bring Gäste nach dem ersten Drink wieder zurück — mit digitalen Stempelkarten, Happy-Hour-Aktionen und Belohnungen für Stammgäste.",
    metaDescription: "Digitale Stempelkarte für Bars & Lounges: Happy Hour, Stammgäste und QR-Code Loyalty mit Stamped. Ohne Hardware, DSGVO-konform.",
    keywords: [
      "digitale Stempelkarte Bar",
      "Loyalty App Bar",
      "Treueprogramm Bar",
      "Kundenbindung Bar",
      "Happy Hour App",
      "Stamped App Bar",
    ],
    audience: "Bar & Lounge Owners",
    useCaseLabel: "Bar Loyalty",
    problems: [
      "Gäste wechseln spontan zwischen Bars",
      "Happy-Hour-Aktionen erreichen Stammgäste oft zu spät",
      "Papierkarten passen nicht zum Abendgeschäft",
      "Keine Übersicht, welche Aktionen Wiederbesuche auslösen",
    ],
    benefits: [
      { title: "Drink-Belohnungen", desc: "Zum Beispiel 5 Cocktails sammeln und einen Signature Drink erhalten." },
      { title: "Happy-Hour Push", desc: "Aktiviere Gäste gezielt vor ruhigen Abenden oder besonderen Events." },
      { title: "Schneller QR-Scan", desc: "Auch bei voller Bar in Sekunden stempeln, ohne neue Hardware." },
      { title: "Event-Aktionen", desc: "Spezielle Karten für Quiz Night, Live-Musik oder Afterwork einfach anlegen." },
    ],
    faqs: [
      {
        question: "Eignet sich Stamped für Bars mit Abendgeschäft?",
        answer: "Ja. Der QR-Code-Scan ist schnell genug für Stoßzeiten und Belohnungen lassen sich passend zu Drinks, Events oder Happy Hour einstellen.",
      },
      {
        question: "Kann ich Aktionen nur für bestimmte Tage nutzen?",
        answer: "Ja. Du kannst Stempelkarten und Push-Aktionen für einzelne Tage, Events oder saisonale Angebote einsetzen.",
      },
    ],
  },

  imbisse: {
    slug: "imbisse",
    title: "Digitale Stempelkarte für Imbisse — Stamped App",
    eyebrow: "Für Imbisse & Take-away",
    subhead:
      "Mach aus Mittagspausen Stammkunden: digitale Stempelkarte per QR-Code für Dönerläden, Burgerläden, Bowls, Pizza und Take-away.",
    metaDescription: "Digitale Stempelkarte für Imbisse, Take-away und Fast Casual Gastronomie. Mehr Stammkunden per QR-Code, ohne Hardware. Jetzt Stamped testen.",
    keywords: [
      "digitale Stempelkarte Imbiss",
      "Loyalty App Imbiss",
      "Take-away Treueprogramm",
      "Döner Stempelkarte digital",
      "Burgerladen Kundenbindung",
      "Stamped App Imbiss",
    ],
    audience: "Take-away & Quick Service Restaurant Owners",
    useCaseLabel: "Take-away Loyalty",
    problems: [
      "Viele Gäste kommen nur zufällig in der Mittagspause",
      "Papierkarten gehen bei To-go-Bestellungen schnell verloren",
      "Stoßzeiten lassen kaum Zeit für komplizierte Prozesse",
      "Aktionen für ruhige Zeiten sind schwer zu kommunizieren",
    ],
    benefits: [
      { title: "Lunch-Stempelkarte", desc: "Zum Beispiel 9 Menüs sammeln und das 10. Menü als Belohnung erhalten." },
      { title: "To-go geeignet", desc: "QR-Code scannen, Stempel vergeben, fertig. Schnell genug für die Mittagspause." },
      { title: "Ruhige Zeiten füllen", desc: "Schicke Aktionen für Nachmittage oder schwächere Wochentage gezielt an Gäste." },
      { title: "Mehr Wiederbesuche", desc: "Gäste haben ihre digitale Stempelkarte immer auf dem Smartphone dabei." },
    ],
    faqs: [
      {
        question: "Funktioniert Stamped bei schnellen To-go-Bestellungen?",
        answer: "Ja. Der Scan dauert nur wenige Sekunden und passt in schnelle Abläufe an der Theke.",
      },
      {
        question: "Kann ich unterschiedliche Produkte belohnen?",
        answer: "Ja. Du kannst eigene Karten für Menüs, Kaffee, Bowls, Burger, Pizza oder andere Angebote erstellen.",
      },
    ],
  },

  foodtrucks: {
    slug: "foodtrucks",
    title: "Digitale Stempelkarte für Foodtrucks — Stamped App",
    eyebrow: "Für Foodtrucks & Pop-ups",
    subhead:
      "Bleib bei wechselnden Standorten im Kopf deiner Gäste — mit digitaler Stempelkarte, Standort-Hinweisen und mobilen Belohnungen.",
    metaDescription: "Stamped für Foodtrucks und Pop-ups: digitale Stempelkarte per QR-Code, Standort-Updates und Kundenbindung ohne feste Filiale.",
    keywords: [
      "digitale Stempelkarte Foodtruck",
      "Foodtruck Loyalty App",
      "Foodtruck Kundenbindung",
      "Pop-up Restaurant App",
      "QR-Code Stempelkarte Foodtruck",
      "Stamped App Foodtruck",
    ],
    audience: "Foodtruck & Pop-up Gastronomy Owners",
    useCaseLabel: "Foodtruck Loyalty",
    problems: [
      "Gäste wissen oft nicht, wo der Truck heute steht",
      "Wiederbesuche sind schwer planbar",
      "Papierkarten passen nicht zu wechselnden Standorten",
      "Events bringen Reichweite, aber kaum dauerhafte Kundendaten",
    ],
    benefits: [
      { title: "Mobile Stempelkarte", desc: "Gäste sammeln unabhängig vom Standort direkt auf dem Smartphone." },
      { title: "Standort-Updates", desc: "Informiere Stammgäste über neue Spots, Events oder Tagesangebote." },
      { title: "Event-Loyalty", desc: "Erstelle besondere Karten für Festivals, Märkte oder Pop-up-Wochen." },
      { title: "Keine feste Hardware", desc: "Ein Smartphone oder Tablet reicht für den QR-Code-Scan komplett aus." },
    ],
    faqs: [
      {
        question: "Brauche ich für Foodtrucks eine feste Kasse oder Filiale?",
        answer: "Nein. Stamped funktioniert mobil mit QR-Code und Smartphone oder Tablet, auch bei wechselnden Standorten.",
      },
      {
        question: "Kann ich Gäste über neue Standorte informieren?",
        answer: "Ja. Du kannst Stammgäste über Aktionen und Standort-Updates erreichen, sobald sie deine digitale Stempelkarte nutzen.",
      },
    ],
  },

  eisdielen: {
    slug: "eisdielen",
    title: "Digitale Stempelkarte für Eisdielen — Stamped App",
    eyebrow: "Für Eisdielen & Dessert-Bars",
    subhead:
      "Mehr Stammgäste in der Saison: digitale Stempelkarten für Kugeln, Becher, Waffeln und Dessert-Aktionen per QR-Code.",
    metaDescription: "Digitale Stempelkarte für Eisdielen und Dessert-Bars. Sammelkarten für Eis, Waffeln und saisonale Aktionen mit Stamped App.",
    keywords: [
      "digitale Stempelkarte Eisdiele",
      "Eisdiele Treuekarte digital",
      "Loyalty App Eisdiele",
      "Eis Stempelkarte App",
      "Dessert Bar Kundenbindung",
      "Stamped App Eisdiele",
    ],
    audience: "Ice Cream Shop & Dessert Bar Owners",
    useCaseLabel: "Eisdielen Loyalty",
    problems: [
      "Saisonale Gäste kommen oft nur unregelmäßig wieder",
      "Papierkarten werden zwischen Besuchen vergessen",
      "Neue Sorten oder Aktionen erreichen Gäste zu spät",
      "Familien und Stammgäste werden selten gezielt belohnt",
    ],
    benefits: [
      { title: "Eis-Stempelkarte", desc: "Zum Beispiel 10 Kugeln sammeln und eine Kugel gratis freischalten." },
      { title: "Saison-Aktionen", desc: "Sommerkarte, Waffel-Aktion oder neue Sorte direkt digital bewerben." },
      { title: "Familienfreundlich", desc: "Digitale Karten sind immer dabei und gehen nicht im Portemonnaie verloren." },
      { title: "Schnell an der Theke", desc: "QR-Code scannen und weiter bedienen, ohne lange Erklärung." },
    ],
    faqs: [
      {
        question: "Kann Stamped saisonale Aktionen für Eisdielen abbilden?",
        answer: "Ja. Du kannst saisonale Karten und Belohnungen für Sommer, neue Sorten oder besondere Dessert-Aktionen erstellen.",
      },
      {
        question: "Ist die digitale Stempelkarte schnell genug für die Theke?",
        answer: "Ja. Der QR-Code-Scan dauert nur wenige Sekunden und eignet sich gut für Stoßzeiten.",
      },
    ],
  },
};

export const VERTICAL_SLUGS = Object.keys(VERTICALS);
