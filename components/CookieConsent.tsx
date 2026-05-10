"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";

const FallingStampCard = ({ delay = 0, x = 0 }) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{ left: `${x}%` }}
    initial={{ y: -60, rotate: 0, opacity: 0 }}
    animate={{
      y: [ -60, 400 ],
      rotate: [0, 15, -15, 0],
      opacity: [0, 1, 1, 0],
    }}
    transition={{
      duration: 6,
      delay,
      repeat: Infinity,
      ease: "linear",
    }}
  >
    <div className="transform-gpu">
      <svg width="50" height="32" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md opacity-20">
        <rect x="2" y="2" width="56" height="36" rx="6" fill="#D4AF37" stroke="#8B4513" strokeWidth="2"/>
        <circle cx="30" cy="20" r="15" fill="#8B4513"/>
        <text x="30" y="25" textAnchor="middle" fill="#D4AF37" fontSize="10" fontWeight="bold">10</text>
        <rect x="10" y="8" width="6" height="6" fill="#D4AF37"/>
        <rect x="10" y="26" width="6" height="6" fill="#D4AF37"/>
        <rect x="44" y="8" width="6" height="6" fill="#D4AF37"/>
        <rect x="44" y="26" width="6" height="6" fill="#D4AF37"/>
        {/* 3D Effect */}
        <rect x="4" y="4" width="56" height="36" rx="6" fill="none" stroke="#654321" strokeWidth="1" opacity="0.3"/>
      </svg>
    </div>
  </motion.div>
);

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  const loadCookies = useCallback((prefs: typeof preferences) => {
    if (prefs.analytics) {
      // Google Analytics laden
    }
    if (prefs.marketing) {
      // Facebook Pixel laden
    }
  }, []);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    queueMicrotask(() => {
      if (!consent) {
        setShowBanner(true);
      } else {
        const savedPreferences = JSON.parse(consent);
        setPreferences(savedPreferences);
        loadCookies(savedPreferences);
      }
    });
  }, [loadCookies]);

  const handleAcceptAll = () => {
    const allPreferences = { necessary: true, analytics: true, marketing: true };
    setPreferences(allPreferences);
    localStorage.setItem("cookieConsent", JSON.stringify(allPreferences));
    loadCookies(allPreferences);
    setShowBanner(false);
  };

  const handleAcceptSelected = () => {
    localStorage.setItem("cookieConsent", JSON.stringify(preferences));
    loadCookies(preferences);
    setShowBanner(false);
  };

  const handleRejectAll = () => {
    const rejectPreferences = { necessary: true, analytics: false, marketing: false };
    setPreferences(rejectPreferences);
    localStorage.setItem("cookieConsent", JSON.stringify(rejectPreferences));
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 bg-gradient-to-br from-cream-100 via-cream-200 to-cream-100 text-coffee-950 rounded-t-2xl shadow-2xl max-h-[90vh] overflow-hidden border-4 border-coffee-700 z-50"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-t-2xl">
        <FallingStampCard delay={0} x={5} />
        <FallingStampCard delay={2} x={25} />
        <FallingStampCard delay={4} x={45} />
        <FallingStampCard delay={6} x={65} />
        <FallingStampCard delay={1} x={85} />
        <FallingStampCard delay={3} x={15} />
        <FallingStampCard delay={5} x={35} />
        <FallingStampCard delay={7} x={55} />
        <FallingStampCard delay={8} x={75} />
        <FallingStampCard delay={9} x={95} />
      </div>

      {/* Subtle overlay for better text readability */}
      <div className="absolute inset-0 bg-cream-100/60 backdrop-blur-sm rounded-t-2xl"></div>

      <div className="relative p-8 overflow-y-auto max-h-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-3xl font-bold text-coffee-950">🍪 Cookie-Einwilligung</h3>
            <button
              onClick={() => setShowBanner(false)}
              className="text-coffee-600 hover:text-coffee-950 text-2xl font-bold transition-colors duration-200"
            >
              ×
            </button>
          </div>
          <p className="text-coffee-800 text-base mb-8 leading-relaxed">
            Wir verwenden Cookies, um unsere Website zu verbessern und Ihnen ein besseres Erlebnis zu bieten.
            Bitte wählen Sie aus, welche Cookies Sie akzeptieren möchten. Ihre Wahl können Sie jederzeit ändern.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="bg-white/70 backdrop-blur-sm rounded-lg p-4 border border-coffee-200/50 shadow-lg">
            <div className="flex items-center mb-2">
              <input
                type="checkbox"
                checked={preferences.necessary}
                disabled
                className="mr-3 w-4 h-4 text-coffee-600 bg-cream-100 border-coffee-300 rounded focus:ring-coffee-500"
              />
              <label className="text-sm font-semibold text-coffee-950">
                Erforderliche Cookies
              </label>
            </div>
            <p className="text-xs text-coffee-700">
              Diese sind notwendig für den Betrieb der Website und können nicht deaktiviert werden.
            </p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-lg p-4 border border-coffee-200/50 shadow-lg">
            <div className="flex items-center mb-2">
              <input
                type="checkbox"
                checked={preferences.analytics}
                onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                className="mr-3 w-4 h-4 text-coffee-600 bg-cream-100 border-coffee-300 rounded focus:ring-coffee-500"
              />
              <label className="text-sm font-semibold text-coffee-950">
                Analyse-Cookies
              </label>
            </div>
            <p className="text-xs text-coffee-700">
              Helfen uns, die Nutzung der Website zu verstehen und zu verbessern.
            </p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-lg p-4 border border-coffee-200/50 shadow-lg">
            <div className="flex items-center mb-2">
              <input
                type="checkbox"
                checked={preferences.marketing}
                onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                className="mr-3 w-4 h-4 text-coffee-600 bg-cream-100 border-coffee-300 rounded focus:ring-coffee-500"
              />
              <label className="text-sm font-semibold text-coffee-950">
                Marketing-Cookies
              </label>
            </div>
            <p className="text-xs text-coffee-700">
              Werden für personalisierte Werbung und Marketing verwendet.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <motion.button
            onClick={handleAcceptAll}
            className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-6 py-3 rounded-lg text-sm font-semibold shadow-lg transition-all duration-200 transform hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ✅ Alle akzeptieren
          </motion.button>
          <motion.button
            onClick={handleAcceptSelected}
            className="bg-gradient-to-r from-coffee-600 to-coffee-700 hover:from-coffee-700 hover:to-coffee-800 text-white px-6 py-3 rounded-lg text-sm font-semibold shadow-lg transition-all duration-200 transform hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            💾 Auswahl speichern
          </motion.button>
          <motion.button
            onClick={handleRejectAll}
            className="bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white px-6 py-3 rounded-lg text-sm font-semibold shadow-lg transition-all duration-200 transform hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ❌ Alle ablehnen
          </motion.button>
          <motion.a
            href="/cookie-policy"
            className="text-coffee-700 hover:text-coffee-950 underline text-sm px-6 py-3 font-medium transition-colors duration-200 flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            📖 Mehr erfahren
          </motion.a>
        </motion.div>
      </div>
    </motion.div>
  );
}
