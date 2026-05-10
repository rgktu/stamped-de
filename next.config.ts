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
    ];
  },
};

export default nextConfig;