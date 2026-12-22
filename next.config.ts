import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true, // Adicione esta linha
  images: {
    unoptimized: true,
  },
};

export default nextConfig;