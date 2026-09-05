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
};

export default nextConfig;
