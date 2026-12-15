import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow ngrok temp tunnels to access Next.js dev resources (HMR, /_next/*).
  // Covers any *.ngrok-free.dev / *.ngrok-free.app / *.ngrok.io subdomain so a
  // new temp link works without editing this file each time.
  allowedDevOrigins: [
    "*.ngrok-free.dev",
    "*.ngrok-free.app",
    "*.ngrok.io",
    "*.ngrok.app",
  ],
  // The site is a single landing page: the old standalone About and
  // Businesses pages now live as sections on the home page.
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/businesses", destination: "/#businesses", permanent: true },
      // Rejecting cookies no longer closes the site; send old links to the policy.
      { source: "/cookie-rejected", destination: "/cookie-policy", permanent: true },
    ];
  },
};

export default nextConfig;
