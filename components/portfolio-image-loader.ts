"use client";

import type { ImageLoaderProps } from "next/image";

export default function portfolioImageLoader({ src, width }: ImageLoaderProps) {
  const match = /^\/images\/(portfolio|projects)\/([\w-]+)\.png$/.exec(src);
  return match ? `/images/optimized/${match[1]}/${match[2]}-${width}.webp` : src;
}
