import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Stamped App, Digitale Stempelkarte",
    short_name: "Stamped",
    description:
      "Digitale Stempelkarten per QR-Code für Gastronomie, Cafés, Restaurants und lokale Betriebe.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#FBF4E8",
    theme_color: "#5B3A29",
    lang: "de-DE",
    icons: [
      {
        src: "/favicon-48.png",
        sizes: "48x48",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
