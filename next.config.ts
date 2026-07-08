import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configurações de imagens externas
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com", // Avatares do Google OAuth
        pathname: "/**",
      },
    ],
  },

  // Headers de segurança para produção
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },

  // Compressão habilitada
  compress: true,

  // Modo estrito do React
  reactStrictMode: true,
};

export default nextConfig;
