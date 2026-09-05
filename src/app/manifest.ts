import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

/**
 * Web app manifest served at /manifest.webmanifest. Improves installability
 * and gives search/social a canonical name, colours, and icon.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.title,
    short_name: SITE.name,
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0c",
    theme_color: "#0a0a0c",
    icons: [
      {
        src: "/logo/favicon.svg?v=2",
        type: "image/svg+xml",
        sizes: "any",
        purpose: "any",
      },
      {
        src: "/favicon.ico",
        sizes: "16x16 32x32 48x48",
        type: "image/x-icon",
      },
    ],
  };
}
