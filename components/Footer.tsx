import Link from "next/link";

const footerLinks = {
  Produkt: [
    { href: "/gastronomie", label: "Für Gastronomie" },
    { href: "/kunden", label: "Für Kunden" },
    { href: "/preise", label: "Preise" },
    { href: "/faq", label: "FAQ" },
  ],
  Unternehmen: [
    { href: "/kontakt", label: "Kontakt" },
    { href: "/datenschutz", label: "Datenschutz" },
    { href: "/impressum", label: "Impressum" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-cream-100 border-t border-coffee-200/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-coffee-800 flex items-center justify-center shadow-warm">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="6" stroke="#FBF4E8" strokeWidth="1.5" />
                  <circle cx="8" cy="8" r="2.5" fill="#FBF4E8" />
                  <circle cx="3.5" cy="8" r="1" fill="#FBF4E8" opacity="0.6" />
                  <circle cx="12.5" cy="8" r="1" fill="#FBF4E8" opacity="0.6" />
                  <circle cx="8" cy="3.5" r="1" fill="#FBF4E8" opacity="0.6" />
                  <circle cx="8" cy="12.5" r="1" fill="#FBF4E8" opacity="0.6" />
                </svg>
              </div>
              <span className="text-lg font-semibold text-coffee-950">Stamped</span>
            </div>
            <p className="text-coffee-800/85 text-sm leading-relaxed max-w-xs">
              Mit Stamped machen wir aus Papier Vergangenheit. Digitale Kundenbindung für moderne Gastronomie.
            </p>
            <p className="text-coffee-700/85 text-xs mt-6">
              © {new Date().getFullYear()} Stamped. Alle Rechte vorbehalten.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-coffee-700 text-xs font-bold uppercase tracking-widest mb-5">
                {group}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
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
