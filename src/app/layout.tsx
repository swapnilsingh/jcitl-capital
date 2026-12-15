import type { Metadata, Viewport } from "next";
import { Libre_Franklin, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Loader } from "@/components/Loader";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ConsentGate, CookieNotice } from "@/components/CookieNotice";
import { JsonLd } from "@/components/JsonLd";
import { SITE, organizationSchema, websiteSchema } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";

const libreFranklin = Libre_Franklin({
  variable: "--font-libre-franklin",
  subsets: ["latin"],
  display: "swap",
});

// Headings — a simple, confident sans.
const inter = Inter({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-jb",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: "%s · JCiTL",
  },
  description: SITE.description,
  applicationName: SITE.name,
  // Home canonical; each page overrides this with its own path.
  alternates: { canonical: "/" },
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "finance",
  icons: {
    // Classic .ico (also served at /favicon.ico) for older browsers and direct
    // requests; adaptive SVG for modern ones.
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/logo/favicon.svg?v=2", type: "image/svg+xml" },
    ],
    apple: [{ url: "/logo/favicon.svg?v=2" }],
  },
  manifest: "/manifest.webmanifest",
  keywords: [...SITE.keywords],
  // Phone/email/address auto-linking mangles the design; disable it.
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: SITE.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    site: SITE.twitterHandle,
    creator: SITE.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

// Correct scaling on every device; dark colour-scheme keeps native UI on-theme.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0c",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${libreFranklin.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body
        className="relative min-h-full bg-bg text-fg"
        suppressHydrationWarning
      >
        {/* Site-wide structured data: brand entity + website. */}
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Loader />
        <div aria-hidden="true" className="site-bg" />
        <SmoothScroll />
        <Nav />
        {children}
        <Footer />
        {/* Every page stays open whatever the visitor chooses. Analytics loads
            only after Accept all. */}
        <CookieNotice />
        <ConsentGate>
          <Analytics />
        </ConsentGate>
      </body>
    </html>
  );
}
