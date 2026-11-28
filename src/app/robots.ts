import type { MetadataRoute } from "next";
import { getMetadataBase } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const origin = getMetadataBase().origin;
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/account", "/api", "/login", "/order", "/brand"],
    },
    sitemap: `${origin}/sitemap.xml`,
  };
}
