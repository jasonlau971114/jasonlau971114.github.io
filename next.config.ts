import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import portfolioImageWidths from "./data/portfolio-image-widths.json";

export default function nextConfig(phase: string): NextConfig {
  const isDevelopment = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    output: "export",
    trailingSlash: true,
    distDir: isDevelopment ? ".next-dev" : ".next",
    images: {
      loader: "custom",
      loaderFile: "./components/portfolio-image-loader.ts",
      deviceSizes: portfolioImageWidths,
      imageSizes: [],
    },
  };
}
