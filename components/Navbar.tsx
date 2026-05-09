"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Startseite" },
  { href: "/gastronomie", label: "Gastronomie" },
  { href: "/kunden", label: "Kunden" },
  { href: "/stamped-app", label: "StampedApp" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-cream-50/85 backdrop-blur-xl border-b border-coffee-200/60 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-coffee-800 flex items-center justify-center shadow-warm group-hover:bg-coffee-900 transition-colors duration-300">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="6" stroke="#FBF4E8" strokeWidth="1.5" />
                  <circle cx="8" cy="8" r="2.5" fill="#FBF4E8" />
                  <circle cx="3.5" cy="8" r="1" fill="#FBF4E8" opacity="0.6" />
                  <circle cx="12.5" cy="8" r="1" fill="#FBF4E8" opacity="0.6" />
                  <circle cx="8" cy="3.5" r="1" fill="#FBF4E8" opacity="0.6" />
                  <circle cx="8" cy="12.5" r="1" fill="#FBF4E8" opacity="0.6" />
                </svg>
              </div>
              <span className="text-lg font-semibold text-coffee-950 tracking-tight">
                Stamped
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm text-coffee-800 hover:text-coffee-950 rounded-lg hover:bg-coffee-100 transition-all duration-200 font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA + hamburger */}
            <div className="flex items-center gap-3">
              <Link
                href="/stamped-app"
                className="hidden lg:inline-flex items-center gap-1.5 px-5 py-2 bg-coffee-900 hover:bg-coffee-950 text-cream-50 text-sm font-semibold rounded-lg btn-glow-primary hover:-translate-y-0.5"
              >
                Jetzt starten
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>

              {/* Hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-lg text-coffee-800 hover:text-coffee-950 hover:bg-coffee-100/70 transition-all"
                aria-label="Menü öffnen"
              >
                <div className="w-5 h-4 flex flex-col justify-between">
                  <motion.span
                    animate={mobileOpen ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }}
                    className="block w-full h-px bg-current origin-center transition-all"
                  />
                  <motion.span
                    animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                    className="block w-full h-px bg-current"
                  />
                  <motion.span
                    animate={mobileOpen ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }}
                    className="block w-full h-px bg-current origin-center transition-all"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-x-0 top-16 z-40 bg-cream-50/95 backdrop-blur-xl border-b border-coffee-200/70 lg:hidden shadow-warm"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 text-coffee-800 hover:text-coffee-950 hover:bg-coffee-100/70 rounded-lg transition-all font-medium"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4 pt-4 border-t border-coffee-200/70">
                <Link
                  href="/stamped-app"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 px-5 py-3 bg-coffee-900 hover:bg-coffee-950 text-cream-50 font-medium rounded-lg transition-all shadow-warm"
                >
                  Jetzt starten →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
