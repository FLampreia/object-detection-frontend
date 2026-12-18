import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.NEXT_BUILD_STANDALONE === "1" ? "standalone" : undefined,
  allowedDevOrigins: ["192.168.1.66", '192.168.1.145'],
};

export default nextConfig;
