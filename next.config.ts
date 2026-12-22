import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.CCB_STATIC === "1"
    ? { output: "export" as const }
    : {}),
  /* config options here */
};

export default nextConfig;
