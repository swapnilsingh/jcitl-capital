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
  // capital.jcitl.com is a single landing page plus Contact.
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/businesses", destination: "/#businesses", permanent: true },
      // Legal pages and careers live on the group site, jcitl.com.
      { source: "/cookie-rejected", destination: "https://jcitl.com/cookie-policy", permanent: true },
      { source: "/cookie-policy", destination: "https://jcitl.com/cookie-policy", permanent: true },
      { source: "/privacy-policy", destination: "https://jcitl.com/privacy-policy", permanent: true },
      { source: "/terms-of-use", destination: "https://jcitl.com/terms-of-use", permanent: true },
      { source: "/careers", destination: "https://jcitl.com/careers", permanent: true },
    ];
  },
};

export default nextConfig;
