import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SITE } from "@/lib/seo";

const footerLinks = {
  Produkt: [
    { href: "/stamped-app", label: "App installieren" },
    { href: "/gastronomie", label: "Für Gastronomie" },
    { href: "/kunden", label: "Für Kunden" },
    { href: "/loesungen", label: "Alle Lösungen" },
  ],
  Lösungen: [
    { href: "/loesungen/cafes", label: "Loyalty App für Cafés" },
    { href: "/loesungen/restaurants", label: "Loyalty App für Restaurants" },
    { href: "/loesungen/baeckereien", label: "Stempelkarte für Bäckereien" },
    { href: "/loesungen/friseure", label: "Kundenkarte für Friseure" },
    { href: "/loesungen/beauty-salons", label: "Loyalty für Beauty Salons" },
    { href: "/loesungen/fitnessstudios", label: "Loyalty für Fitnessstudios" },
    { href: "/loesungen/kleinunternehmen", label: "Für Kleinunternehmen" },
  ],
  Unternehmen: [
    { href: "/ueber-uns", label: "Über uns" },
    { href: "/presse", label: "Presse & Links" },
    { href: "/blog", label: "Blog" },
    { href: "/kontakt", label: "Kontakt aufnehmen" },
  ],
  Social: [
    { href: SITE.socials.instagram, label: "Instagram" },
    { href: SITE.socials.tiktok, label: "TikTok" },
    { href: SITE.socials.youtube, label: "YouTube" },
  ],
  Rechtliches: [
    { href: "/datenschutz", label: "Datenschutz" },
    { href: "/cookie-policy", label: "Cookie-Policy" },
    { href: "/impressum", label: "Impressum" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-cream-100 border-t border-coffee-200/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand, spans 2 cols on md+ */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <Logo size={38} />
              <span className="text-lg font-semibold text-coffee-950">Stamped</span>
            </div>
            <p className="text-coffee-800/85 text-sm leading-relaxed max-w-xs">
              Mit Stamped machen wir aus Papier Vergangenheit. Digitale Kundenbindung für moderne Gastronomie und kleine Betriebe.
            </p>
            <p className="text-coffee-700/85 text-xs mt-6">
              © {new Date().getFullYear()} Stamped. Alle Rechte vorbehalten.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <div className="text-coffee-700 text-xs font-bold uppercase tracking-widest mb-5">
                {group}
              </div>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-coffee-800/90 hover:text-coffee-950 text-sm transition-colors duration-200 font-medium"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-coffee-200/70 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-coffee-700/85 text-xs">
            Gebaut mit Leidenschaft für die Gastronomie.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-coffee-800/80 text-xs">Alle Systeme betriebsbereit</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
