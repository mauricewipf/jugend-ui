import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/standalone/[...path]": ["./dist/**"],
  },
};

export default nextConfig;
