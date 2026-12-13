import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [],
    unoptimized: false,
  },
  // La dirección vieja de Render redirige al dominio propio.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "aurea-isyq.onrender.com" }],
        destination: "https://www.aureajoyas.com.ar/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
