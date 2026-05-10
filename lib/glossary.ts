/**
 * Glossary / Lexikon entries — informational SEO targeting "Was ist X?" queries.
 * Each term gets /lexikon/[slug] with DefinedTerm schema + 250-400 word definition.
 */

export type GlossaryEntry = {
  slug: string;
  term: string;
  shortDef: string; // 1-2 sentences (used in meta description)
  longDef: { heading: string; paragraphs: string[] }[]; // structured body
  related: string[]; // slugs
  keywords: string[];
};

export const GLOSSARY: Record<string, GlossaryEntry> = {
  "digitale-stempelkarte": {
    slug: "digitale-stempelkarte",
    term: "Digitale Stempelkarte",
    shortDef:
      "Eine digitale Stempelkarte ersetzt die klassische Papierstempelkarte durch eine App- oder Browser-basierte Lösung. Stempel werden per QR-Code gesammelt, Belohnungen automatisch freigeschaltet.",
    longDef: [
      {
        heading: "Was ist eine digitale Stempelkarte?",
        paragraphs: [
          "Eine digitale Stempelkarte ist die zeitgemäße Variante der klassischen Papierstempelkarte: Statt einer Karte aus Papier mit Stempeln vom Bäcker oder Café liegt die Karte digital auf dem Smartphone des Gastes. Stempel werden per QR-Code-Scan gesammelt, Belohnungen schalten sich bei voller Karte automatisch frei.",
          "Im Gegensatz zur Papierkarte geht eine digitale Stempelkarte nicht verloren, ist hygienisch, lässt sich personalisieren und liefert dem Betrieb wertvolle Daten über Stammkunden-Verhalten.",
        ],
      },
      {
        heading: "Wie funktioniert eine digitale Stempelkarte?",
        paragraphs: [
          "Der Gast scannt beim Bezahlen den QR-Code des Betriebs (oder umgekehrt). Der Stempel wird automatisch auf der digitalen Karte gutgeschrieben. Sobald die Karte voll ist, schaltet sich die Belohnung sofort frei, der Gast bekommt eine Push-Mitteilung.",
          "Im Hintergrund sammelt der Betrieb anonyme Daten zur Stammkundenfrequenz, zu Tageszeiten und beliebten Belohnungen, ohne dass der Mitarbeiter manuell etwas eintragen muss.",
        ],
      },
      {
        heading: "Vorteile gegenüber der Papier-Stempelkarte",
        paragraphs: [
          "Die wichtigsten Vorteile sind: keine Verlustquote, kein Papier-Druck, automatische Belohnungs-Freigabe, Push-Mitteilungen für Aktionen, eigenes Branding ohne Druckaufwand und volle DSGVO-Konformität bei seriösen Anbietern.",
        ],
      },
    ],
    related: ["loyalty-programm", "qr-code-marketing", "stempelkarte"],
    keywords: ["digitale Stempelkarte", "Stempelkarte digital", "Stempelkarten App"],
  },

  "loyalty-programm": {
    slug: "loyalty-programm",
    term: "Loyalty-Programm",
    shortDef:
      "Ein Loyalty-Programm belohnt wiederkehrende Kunden mit Vorteilen wie Stempeln, Punkten oder Gutscheinen, um die Wiederbesuchsrate zu erhöhen.",
    longDef: [
      {
        heading: "Was ist ein Loyalty-Programm?",
        paragraphs: [
          "Ein Loyalty-Programm (oder Treueprogramm) ist ein Marketing-System, das Stammkunden für ihre Wiederkehr belohnt. Klassische Mechaniken sind Stempelkarten (10. Kaffee gratis), Punktesysteme (1 € = 1 Punkt) oder gestaffelte Status-Programme (Bronze, Silber, Gold).",
        ],
      },
      {
        heading: "Welche Loyalty-Mechaniken funktionieren?",
        paragraphs: [
          "Für kleine Betriebe und Gastronomie funktionieren einfache Stempelkarten am besten: klar verständlich, schnell erlebbar, sofortige Belohnung. Komplexere Punktesysteme lohnen sich erst ab größeren Filialnetzen.",
          "Pull-Mechaniken wie 'Geburtstags-Bonus', 'Empfehlungs-Belohnung' oder 'Wochenend-Aktion per Push' steigern die Aktivität deutlich.",
        ],
      },
      {
        heading: "Was bringt ein Loyalty-Programm konkret?",
        paragraphs: [
          "Studien zeigen: gut umgesetzte Loyalty-Programme steigern die Wiederbesuchsrate um 20-40% und den durchschnittlichen Umsatz pro Kunde um 10-25%.",
        ],
      },
    ],
    related: ["digitale-stempelkarte", "kundenbindung", "treueprogramm"],
    keywords: ["Loyalty Programm", "Treueprogramm", "Kundenbindungsprogramm"],
  },

  "qr-code-marketing": {
    slug: "qr-code-marketing",
    term: "QR-Code-Marketing",
    shortDef:
      "QR-Code-Marketing nutzt scannbare Codes, um Gäste schnell zu Aktionen, Stempelkarten oder digitalen Inhalten zu führen, ohne App-Download.",
    longDef: [
      {
        heading: "Was ist QR-Code-Marketing?",
        paragraphs: [
          "QR-Code-Marketing nutzt scannbare zweidimensionale Codes, um Kunden direkt zu digitalen Inhalten, Aktionen oder Loyalty-Programmen zu führen. Der QR-Code ist heute auf jedem Smartphone scannbar, ohne App.",
        ],
      },
      {
        heading: "Wo lohnt sich QR-Code-Marketing?",
        paragraphs: [
          "Im Café für die digitale Stempelkarte am Tresen, im Restaurant für die digitale Speisekarte am Tisch, in der Bäckerei für Sonderaktionen am Wochenende, im Friseursalon für Bewertungen nach dem Termin.",
          "Wichtig: der QR-Code muss prominent platziert sein, klar beschriftet ('Stempel sammeln') und ein klares Versprechen liefern.",
        ],
      },
      {
        heading: "Best Practices",
        paragraphs: [
          "Halte den Call-to-Action am QR-Code kurz und konkret. Nutze QR-Codes in Drucksachen, am POS und in der digitalen Werbung. Tracke Scans, um zu verstehen, welche Platzierungen funktionieren.",
        ],
      },
    ],
    related: ["digitale-stempelkarte", "mobile-loyalty"],
    keywords: ["QR-Code Marketing", "QR-Code Stempelkarte", "QR-Code Loyalty"],
  },

  kundenbindung: {
    slug: "kundenbindung",
    term: "Kundenbindung",
    shortDef:
      "Kundenbindung beschreibt alle Maßnahmen eines Betriebs, um aus Erstkunden Stammkunden zu machen, mit dem Ziel höherer Wiederbesuchsraten.",
    longDef: [
      {
        heading: "Was ist Kundenbindung?",
        paragraphs: [
          "Kundenbindung ist die Summe aller Maßnahmen eines Betriebs, die darauf abzielen, Erstkunden zu Stammkunden zu machen. Sie unterscheidet sich von Kundengewinnung, die auf neue Kunden abzielt.",
        ],
      },
      {
        heading: "Warum ist Kundenbindung wichtig?",
        paragraphs: [
          "Stammkunden sind 5-7x günstiger zu halten als neue Kunden zu gewinnen. Sie geben pro Besuch im Schnitt 25-40% mehr aus und empfehlen aktiv weiter.",
          "In der Gastronomie ist Kundenbindung oft entscheidend für die Marge: ein Café mit 30% Stammkundenanteil erwirtschaftet typischerweise mehr Marge als eines mit 5%.",
        ],
      },
      {
        heading: "Wie geht Kundenbindung 2026?",
        paragraphs: [
          "Die wichtigsten Hebel sind: konsistente Qualität, persönliche Beziehung, digitale Loyalty-Programme wie die Stamped App, gezielte Aktionen und Push-Reminder, sowie das aktive Einholen von Bewertungen.",
        ],
      },
    ],
    related: ["loyalty-programm", "stammkunden"],
    keywords: ["Kundenbindung", "Customer Retention", "Stammkundenbindung"],
  },

  "dsgvo-loyalty": {
    slug: "dsgvo-loyalty",
    term: "DSGVO-konforme Loyalty App",
    shortDef:
      "Eine DSGVO-konforme Loyalty App speichert Daten ausschließlich auf europäischen Servern, holt Einwilligungen ein und ermöglicht Auskunft sowie Löschung jederzeit.",
    longDef: [
      {
        heading: "Was bedeutet DSGVO-konform für eine Loyalty App?",
        paragraphs: [
          "DSGVO-konform bedeutet: alle personenbezogenen Daten werden auf europäischen Servern verarbeitet, Nutzer erhalten transparente Informationen, geben aktive Einwilligung und können Daten jederzeit einsehen oder löschen lassen.",
        ],
      },
      {
        heading: "Warum ist das für Cafés und kleine Betriebe wichtig?",
        paragraphs: [
          "Als Anbieter eines Loyalty-Programms bist du der Verantwortliche im Sinne der DSGVO. Bußgelder bei Verstößen können bis zu 4% des Jahresumsatzes betragen, eine ernste Größenordnung selbst für kleine Betriebe.",
          "Eine DSGVO-konforme App nimmt dir diese Last ab: sie regelt Auftragsverarbeitung, Speicherort, Lösch-Workflows und Einwilligungen technisch sauber.",
        ],
      },
      {
        heading: "Worauf achten?",
        paragraphs: [
          "Server in der EU, Auftragsverarbeitungsvertrag (AVV) auf Wunsch, klare Datenschutzerklärung, Lösch- und Auskunfts-Funktion eingebaut. Stamped erfüllt alle vier Kriterien nativ.",
        ],
      },
    ],
    related: ["digitale-stempelkarte", "loyalty-programm"],
    keywords: ["DSGVO Loyalty App", "Loyalty App Datenschutz", "DSGVO Stempelkarte"],
  },

  stempelkarte: {
    slug: "stempelkarte",
    term: "Stempelkarte",
    shortDef:
      "Eine Stempelkarte ist eine Loyalty-Karte, auf der für jeden Einkauf ein Stempel gesammelt wird, bis eine Belohnung freigeschaltet ist.",
    longDef: [
      {
        heading: "Was ist eine Stempelkarte?",
        paragraphs: [
          "Eine Stempelkarte ist die einfachste Form eines Loyalty-Programms: für jeden Einkauf bekommt der Gast einen Stempel auf einer kleinen Karte. Sobald eine bestimmte Anzahl erreicht ist (z. B. 10 Kaffees), schaltet sich eine Belohnung frei (z. B. ein gratis Kaffee).",
        ],
      },
      {
        heading: "Warum funktioniert die Stempelkarte seit Jahrzehnten?",
        paragraphs: [
          "Sie ist visuell, fortschrittsbasiert und greifbar. Die menschliche Psychologie liebt Fortschrittsbalken, jedes Stempelfeld, das gefüllt wird, motiviert zum nächsten Besuch.",
        ],
      },
      {
        heading: "Stempelkarte heute: digital statt Papier",
        paragraphs: [
          "Die Mechanik bleibt 1:1 gleich, nur das Medium ändert sich: Statt Karton lebt die Stempelkarte heute im Smartphone des Gastes, mit allen Vorteilen einer digitalen Lösung.",
        ],
      },
    ],
    related: ["digitale-stempelkarte", "loyalty-programm"],
    keywords: ["Stempelkarte", "Stempelkarten", "Stempelkarte Café"],
  },

  treueprogramm: {
    slug: "treueprogramm",
    term: "Treueprogramm",
    shortDef:
      "Ein Treueprogramm belohnt regelmäßige Kunden mit Vorteilen, mit dem Ziel, die Stammkundenbindung zu erhöhen.",
    longDef: [
      {
        heading: "Was ist ein Treueprogramm?",
        paragraphs: [
          "Treueprogramm ist der deutsche Begriff für Loyalty-Programm: ein System, das wiederkehrende Kunden für ihre Treue belohnt. Es kann auf Stempeln, Punkten oder Status-Stufen aufgebaut sein.",
        ],
      },
      {
        heading: "Wie unterscheidet sich ein Treueprogramm vom einfachen Rabatt?",
        paragraphs: [
          "Ein Rabatt belohnt einen einzelnen Einkauf, ein Treueprogramm belohnt die Wiederholung. Das Ziel ist nicht der nächste Verkauf, sondern der zehnte.",
        ],
      },
      {
        heading: "Treueprogramm für kleine Betriebe",
        paragraphs: [
          "Für Cafés, Bäckereien, Restaurants und Friseure ist die digitale Stempelkarte oft die ideale Treueprogramm-Form: einfach für Gäste, datenreich für den Betreiber, ohne Hardware umsetzbar.",
        ],
      },
    ],
    related: ["loyalty-programm", "kundenbindung", "digitale-stempelkarte"],
    keywords: ["Treueprogramm", "Bonusprogramm", "Treuekarte"],
  },

  "customer-retention": {
    slug: "customer-retention",
    term: "Customer Retention",
    shortDef:
      "Customer Retention beschreibt die Fähigkeit eines Unternehmens, bestehende Kunden zu halten, gemessen oft als Wiederkaufrate über Zeit.",
    longDef: [
      {
        heading: "Was ist Customer Retention?",
        paragraphs: [
          "Customer Retention (Kundenbindung im engeren Sinn) ist die Fähigkeit eines Unternehmens, einmal gewonnene Kunden über einen längeren Zeitraum zu halten. Sie wird typischerweise als Prozentsatz gemessen: wie viele Kunden vom Vormonat sind diesen Monat wiedergekehrt?",
        ],
      },
      {
        heading: "Warum ist Customer Retention wichtiger als Akquise?",
        paragraphs: [
          "Bestandskunden sind 5-7x billiger zu halten als neue zu gewinnen. Eine Steigerung der Retention um 5% steigert den Profit oft um 25-95% (Bain & Company).",
        ],
      },
      {
        heading: "Wie misst man Retention im Café oder Restaurant?",
        paragraphs: [
          "Mit einer digitalen Loyalty-App wie Stamped: du siehst, wie oft welcher Gast in welchem Zeitraum kommt, ohne Schätzung oder Bauchgefühl.",
        ],
      },
    ],
    related: ["kundenbindung", "loyalty-programm"],
    keywords: ["Customer Retention", "Kundenbindungsrate", "Retention Marketing"],
  },

  "push-notification-marketing": {
    slug: "push-notification-marketing",
    term: "Push-Notification-Marketing",
    shortDef:
      "Push-Notification-Marketing nutzt App-Mitteilungen, um Stammkunden gezielt zu Aktionen, Belohnungen oder Sonderangeboten einzuladen.",
    longDef: [
      {
        heading: "Was ist Push-Notification-Marketing?",
        paragraphs: [
          "Push-Notification-Marketing nutzt die Mitteilungen einer App, um Stammkunden direkt am Smartphone anzusprechen. Im Gegensatz zu E-Mail oder Newsletter erreicht eine Push-Mitteilung den Gast sofort und mit hoher Aufmerksamkeit.",
        ],
      },
      {
        heading: "Wie geht Push-Notification-Marketing in der Gastronomie?",
        paragraphs: [
          "Beispiele: 'Heute -20% auf Mittagstisch', 'Sonntagsbrötchen bis 12 Uhr', 'Dein 9. Stempel wartet, noch einer bis zur Belohnung'. Wichtig: nicht zu oft, nicht zu generisch.",
        ],
      },
      {
        heading: "Was ist die ideale Frequenz?",
        paragraphs: [
          "1-2 Push-Mitteilungen pro Woche pro Gast. Mehr führt zu Abmeldungen, weniger lässt das Programm einschlafen. Personalisierte Pushs (Geburtstag, Stempel-Erinnerung) haben deutlich höhere Öffnungsraten.",
        ],
      },
    ],
    related: ["loyalty-programm", "mobile-loyalty"],
    keywords: ["Push Notification Marketing", "Push Mitteilungen Gastronomie", "Push Marketing"],
  },

  "branding-loyalty": {
    slug: "branding-loyalty",
    term: "Branding im Loyalty-Programm",
    shortDef:
      "Branding im Loyalty-Programm bedeutet, dass die Treuekarte das Erscheinungsbild des eigenen Betriebs trägt, statt Drittanbieter-Branding.",
    longDef: [
      {
        heading: "Warum ist eigenes Branding bei Loyalty-Programmen wichtig?",
        paragraphs: [
          "Eine Loyalty-Karte mit Logo, Farben und Bildwelt deines Betriebs verstärkt die Markenwahrnehmung jedes Mal, wenn der Gast sie öffnet. Generische Drittanbieter-Karten verschenken diesen Touchpoint.",
        ],
      },
      {
        heading: "Branding bei Stamped",
        paragraphs: [
          "Stamped bietet vollständig anpassbares Branding: dein Logo, deine Farben, deine Banner-Bilder. Die Karte wirkt für den Gast wie deine eigene App, nicht wie ein Stamped-Produkt.",
        ],
      },
    ],
    related: ["loyalty-programm", "mobile-loyalty"],
    keywords: ["Branding Loyalty App", "Eigenes Branding Stempelkarte"],
  },

  bonusprogramm: {
    slug: "bonusprogramm",
    term: "Bonusprogramm",
    shortDef:
      "Ein Bonusprogramm belohnt Kunden mit Boni für Wiederkäufe, oft als Punktesystem oder Stempelkarte.",
    longDef: [
      {
        heading: "Was ist ein Bonusprogramm?",
        paragraphs: [
          "Bonusprogramm ist ein Sammelbegriff für Loyalty-Mechaniken, bei denen Kunden für ihre Treue Boni erhalten, klassisch in Form von Punkten, Stempeln, Gutscheinen oder Rabatten.",
        ],
      },
      {
        heading: "Bonusprogramm vs. Stempelkarte",
        paragraphs: [
          "Eine Stempelkarte ist eine spezielle, einfache Form des Bonusprogramms. Komplexere Bonusprogramme arbeiten mit gestaffelten Belohnungen, Sonderaktionen und Status-Stufen.",
        ],
      },
    ],
    related: ["loyalty-programm", "treueprogramm", "stempelkarte"],
    keywords: ["Bonusprogramm", "Bonuskarte", "Bonussystem"],
  },

  "gastronomie-software": {
    slug: "gastronomie-software",
    term: "Gastronomie-Software",
    shortDef:
      "Gastronomie-Software umfasst alle digitalen Tools für die Gastronomie, von Kassensystemen über Reservierung bis hin zu Loyalty-Apps wie Stamped.",
    longDef: [
      {
        heading: "Was zählt zu Gastronomie-Software?",
        paragraphs: [
          "Gastronomie-Software ist ein breites Feld: Kassensysteme, Reservierungs-Tools, Bestell-Apps, Lieferantenmanagement, Personalplanung und Loyalty-Programme wie die Stamped App.",
        ],
      },
      {
        heading: "Welche Gastronomie-Software ist Pflicht, welche optional?",
        paragraphs: [
          "Pflicht in Deutschland: zertifiziertes Kassensystem (TSE). Hochrelevant: Loyalty-Lösung für Stammkundenbindung. Optional je nach Konzept: Reservierung, Bestell-App, Lieferantenmanagement.",
        ],
      },
    ],
    related: ["loyalty-programm", "digitale-stempelkarte"],
    keywords: ["Gastronomie Software", "Software für Gastronomie"],
  },

  "cafe-marketing": {
    slug: "cafe-marketing",
    term: "Café-Marketing",
    shortDef:
      "Café-Marketing umfasst alle Maßnahmen, mit denen ein Café neue Gäste gewinnt und Stammgäste hält, von Social Media bis Loyalty-Programmen.",
    longDef: [
      {
        heading: "Was gehört zu Café-Marketing?",
        paragraphs: [
          "Café-Marketing umfasst Local SEO, Google-Bewertungen, Instagram-Präsenz, lokale Kooperationen, Saison-Aktionen und vor allem ein konsequentes Loyalty-Programm.",
        ],
      },
      {
        heading: "Welche Maßnahme bringt am meisten?",
        paragraphs: [
          "Für die meisten Cafés ist die Mischung aus Google-Bewertungen, Instagram und einer digitalen Stempelkarte am wirkungsvollsten. Diese drei Hebel decken Akquise und Retention ab.",
        ],
      },
    ],
    related: ["loyalty-programm", "digitale-stempelkarte"],
    keywords: ["Café Marketing", "Café Werbung", "Café Stammkunden gewinnen"],
  },

  "mobile-loyalty": {
    slug: "mobile-loyalty",
    term: "Mobile Loyalty",
    shortDef:
      "Mobile Loyalty bezeichnet Treueprogramme, die primär über das Smartphone des Kunden laufen, ohne physische Karte.",
    longDef: [
      {
        heading: "Was ist Mobile Loyalty?",
        paragraphs: [
          "Mobile Loyalty bezeichnet alle Treueprogramme, die primär über das Smartphone laufen: digitale Stempelkarten, Punktesysteme in Apps, Push-Mitteilungen mit Belohnungen.",
        ],
      },
      {
        heading: "Warum Mobile Loyalty 2026?",
        paragraphs: [
          "Über 95% aller Erwachsenen in Deutschland besitzen ein Smartphone. Eine Loyalty-Karte auf dem Handy ist immer dabei, geht nicht verloren und liefert dem Betrieb verwertbare Daten, die Papierkarten nie liefern könnten.",
        ],
      },
    ],
    related: ["digitale-stempelkarte", "loyalty-programm"],
    keywords: ["Mobile Loyalty", "Smartphone Stempelkarte", "Mobile Treueprogramm"],
  },

  stammkunden: {
    slug: "stammkunden",
    term: "Stammkunden",
    shortDef:
      "Stammkunden sind Kunden, die wiederholt und regelmäßig in einem Betrieb einkaufen, meist die wertvollste Kundengruppe.",
    longDef: [
      {
        heading: "Was sind Stammkunden?",
        paragraphs: [
          "Stammkunden sind Kunden, die einen Betrieb wiederholt und regelmäßig besuchen. Definition variiert je nach Branche: in einem Café könnten 4+ Besuche pro Monat als Stammkunde zählen, im Restaurant 2+.",
        ],
      },
      {
        heading: "Warum sind Stammkunden so wertvoll?",
        paragraphs: [
          "Stammkunden machen oft 20-30% der Kunden aus, generieren aber 60-80% des Umsatzes (Pareto-Prinzip). Sie sind außerdem die wertvollste Quelle für Empfehlungen.",
        ],
      },
      {
        heading: "Stammkunden gewinnen mit Stamped",
        paragraphs: [
          "Mit einer digitalen Stempelkarte wie Stamped misst du erstmals systematisch, wer Stammkunde ist, und kannst gezielt mit Push-Aktionen, Geburtstags-Boni und Empfehlungs-Belohnungen arbeiten.",
        ],
      },
    ],
    related: ["customer-retention", "kundenbindung", "loyalty-programm"],
    keywords: ["Stammkunden", "Stammkundenbindung", "Stammkunden gewinnen"],
  },
};

export const GLOSSARY_SLUGS = Object.keys(GLOSSARY);
