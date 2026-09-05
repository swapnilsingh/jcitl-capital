import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

/**
 * robots.txt served at /robots.txt. Allows all crawlers across the whole site
 * (except Next internals and API routes) and points them to the sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
