import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 85 is used for photography (see components/ui/Photo.tsx). Next.js only serves the qualities listed here.
    qualities: [75, 85],
  },
};

export default nextConfig;
