import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/portfolio/skilltalk",
        destination: "/portfolio/skilltok",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
