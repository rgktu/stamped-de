/**
 * City landing-page data — programmatic SEO for local search intent.
 * Each entry produces /standorte/[slug] with LocalBusiness schema +
 * unique title, description, intro paragraph, and local proof points.
 */

export type City = {
  slug: string;
  name: string;
  region: string;
  shortName?: string; // for headlines
  intro: string;
  district: string; // 1-2 hot areas/streets to feel local
  popHint: string; // e.g. "1,5 Mio. Einwohner"
  scenes: string[]; // 3 short loyalty scenes (Café-Szene, Bäckerei-Szene...)
};

export const CITIES: Record<string, City> = {
  muenchen: {
    slug: "muenchen",
    name: "München",
    region: "Bayern",
    intro:
      "Münchens Café-Szene ist groß, lebendig, kompetitiv. Die Stamped App hilft Cafés, Bäckereien und kleinen Betrieben in München, aus Laufkundschaft echte Stammgäste zu machen.",
    district: "Glockenbach, Maxvorstadt, Schwabing",
    popHint: "1,5 Mio. Einwohner",
    scenes: [
      "Vom Drittwellen-Café in der Maxvorstadt bis zur Eisdiele am Viktualienmarkt",
      "Wochenmarkt-Bäckereien in Schwabing, die Stammkunden wertschätzen wollen",
      "Boutique-Coffeeshops im Glockenbach mit klarer Brand-DNA",
    ],
  },
  berlin: {
    slug: "berlin",
    name: "Berlin",
    region: "Berlin",
    intro:
      "Berlin lebt von seinen Nachbarschafts-Cafés, Bäckereien und Späti-Kulturen. Mit der Stamped App holst du dir die Stammkunden zurück, die in Berlin sonst leicht zur nächsten Kiez-Alternative wechseln.",
    district: "Kreuzberg, Prenzlauer Berg, Neukölln, Mitte",
    popHint: "3,8 Mio. Einwohner",
    scenes: [
      "Specialty-Coffee Cafés in Kreuzberg und Friedrichshain",
      "Sonntagsbrötchen-Bäckereien in Prenzlauer Berg",
      "Veganer Imbiss in Neukölln, der Stammkundenbindung digital denkt",
    ],
  },
  hamburg: {
    slug: "hamburg",
    name: "Hamburg",
    region: "Hamburg",
    intro:
      "In Hamburgs Stadtteilen entscheidet die Wiederkehr darüber, ob ein Café überlebt. Die Stamped App gibt Hamburger Cafés, Bäckereien und Friseurläden ein digitales Loyalty-System, das im Alltag funktioniert.",
    district: "Sternschanze, Eppendorf, Ottensen, St. Pauli",
    popHint: "1,9 Mio. Einwohner",
    scenes: [
      "Kaffeerösterei in der Schanze mit treuer Frühstückskundschaft",
      "Eppendorfer Bäckerei mit Frühaufsteher-Stammgästen",
      "Boutique-Friseur in Ottensen, der Termin-Stammkundschaft hält",
    ],
  },
  koeln: {
    slug: "koeln",
    name: "Köln",
    region: "Nordrhein-Westfalen",
    intro:
      "Köln ist Café-Stadt, Bäckerei-Stadt, Imbiss-Stadt. Die Stamped App hilft Kölner Betrieben, Stammkunden über alle Veedel hinweg zu binden, ohne Papier und ohne Hardware.",
    district: "Belgisches Viertel, Ehrenfeld, Südstadt",
    popHint: "1,1 Mio. Einwohner",
    scenes: [
      "Specialty Coffee im Belgischen Viertel",
      "Bäckerei in Ehrenfeld mit Wochenmarkt-Charme",
      "Bistro in der Südstadt, das Mittagstisch-Stammgäste belohnt",
    ],
  },
  frankfurt: {
    slug: "frankfurt",
    name: "Frankfurt am Main",
    shortName: "Frankfurt",
    region: "Hessen",
    intro:
      "Im Frankfurter Bahnhofsviertel, in Bornheim und Sachsenhausen entscheidet die digitale Kundenbindung darüber, ob aus Pendlern Stammgäste werden. Die Stamped App liefert Frankfurter Betrieben dieses Tool.",
    district: "Bahnhofsviertel, Bornheim, Sachsenhausen",
    popHint: "770 Tsd. Einwohner",
    scenes: [
      "Coffeeshop im Bahnhofsviertel mit Pendler-Stammkundschaft",
      "Bäckerei in Bornheim, die Wochenend-Aktionen pushen will",
      "Apfelwein-Imbiss in Sachsenhausen mit Loyalty-Mechanik",
    ],
  },
  duesseldorf: {
    slug: "duesseldorf",
    name: "Düsseldorf",
    region: "Nordrhein-Westfalen",
    intro:
      "Düsseldorfer Cafés, Bäckereien und Beauty-Studios stehen für Premium-Erlebnisse. Die Stamped App passt zu diesem Anspruch, mit Branding-Optionen, sauberer UX und DSGVO-Konformität.",
    district: "Flingern, Pempelfort, Carlstadt",
    popHint: "650 Tsd. Einwohner",
    scenes: [
      "Specialty Coffee in Flingern",
      "Beauty-Studio in Pempelfort mit Premium-Loyalty-Programm",
      "Patisserie in der Carlstadt mit treuer Stammkundschaft",
    ],
  },
  stuttgart: {
    slug: "stuttgart",
    name: "Stuttgart",
    region: "Baden-Württemberg",
    intro:
      "Stuttgart hat eine starke Café- und Bäckerei-Kultur. Die Stamped App hilft Stuttgarter Betrieben, Stammkunden digital zu führen, ohne den lokalen Charme zu verlieren.",
    district: "West, Süd, Bohnenviertel",
    popHint: "630 Tsd. Einwohner",
    scenes: [
      "Stadtteilkaffee im Stuttgarter Westen",
      "Bäckerei im Süden mit klassischer Stammkundschaft",
      "Bistro im Bohnenviertel mit hippem Loyalty-Konzept",
    ],
  },
  leipzig: {
    slug: "leipzig",
    name: "Leipzig",
    region: "Sachsen",
    intro:
      "Leipziger Stadtteile wie Plagwitz, Connewitz und Südvorstadt sind Brutstätten für junge Café-Konzepte. Die Stamped App liefert die Loyalty-Mechanik, die zu diesen Konzepten passt.",
    district: "Plagwitz, Connewitz, Südvorstadt",
    popHint: "620 Tsd. Einwohner",
    scenes: [
      "Drittwellen-Café in Plagwitz",
      "Veganes Bistro in Connewitz",
      "Bäckerei in der Südvorstadt mit Sonntagsstammkundschaft",
    ],
  },
  dresden: {
    slug: "dresden",
    name: "Dresden",
    region: "Sachsen",
    intro:
      "Dresdner Cafés und Bäckereien profitieren von Touristen, leben aber von Stammgästen. Die Stamped App balanciert beide Seiten, mit lokalem Loyalty-Programm.",
    district: "Neustadt, Striesen, Blasewitz",
    popHint: "560 Tsd. Einwohner",
    scenes: [
      "Café in der Dresdner Neustadt mit Locals + Touristen",
      "Bäckerei in Striesen mit Wochenmarkt-Tradition",
      "Boutique in Blasewitz mit treuer Premium-Klientel",
    ],
  },
  hannover: {
    slug: "hannover",
    name: "Hannover",
    region: "Niedersachsen",
    intro:
      "In Hannover entscheidet die Wiederbesuchsrate über die Marge. Die Stamped App gibt Hannoveraner Betrieben ein professionelles Loyalty-System, das Stammkunden aktiv hält.",
    district: "Linden, List, Südstadt",
    popHint: "540 Tsd. Einwohner",
    scenes: [
      "Café in Linden mit junger Stammkundschaft",
      "Bäckerei in der List mit klassischem Frühstücksgeschäft",
      "Friseur in der Südstadt mit treuer Termin-Klientel",
    ],
  },
};

export const CITY_SLUGS = Object.keys(CITIES);
