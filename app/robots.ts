import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/data/site-url";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const url = getSiteUrl();
  return {
    rules: { userAgent: "*", allow: url.pathname },
    sitemap: new URL("sitemap.xml", url).href,
  };
}
