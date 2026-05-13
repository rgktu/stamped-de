import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.stampedapp.de",
          },
        ],
        destination: "https://stampedapp.de/:path*",
        permanent: true,
      },
      {
        source: "/loesungen/friseure",
        destination: "/loesungen/bars",
        permanent: true,
      },
      {
        source: "/loesungen/beauty-salons",
        destination: "/loesungen/eisdielen",
        permanent: true,
      },
      {
        source: "/loesungen/fitnessstudios",
        destination: "/loesungen/foodtrucks",
        permanent: true,
      },
      {
        source: "/loesungen/kleinunternehmen",
        destination: "/loesungen/imbisse",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
