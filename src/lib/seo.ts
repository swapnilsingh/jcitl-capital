import type { Metadata } from "next";

/**
 * Central SEO configuration and helpers.
 *
 * IMPORTANT: nothing here renders visible page content — it only produces
 * <head> metadata (titles, descriptions, canonicals, Open Graph / Twitter
 * cards) and JSON-LD structured data. Copy is reused verbatim from the site's
 * existing content so the on-page wording is never altered.
 */

export const SITE = {
  url: "https://jcitl.com",
  name: "JCiTL",
  legalName: "JCiTL Pvt Ltd",
  title: "JCiTL | Parent Company of Specialist Businesses",
  description:
    "JCiTL is the parent company of a group of specialist businesses across advisory, venture capital, private equity, mergers and acquisitions and, soon, IT services.",
  locale: "en_US",
  twitterHandle: "@JCiTLOfficial",
  email: "info@jcitl.com",
  telephone: "+91-80-4203-5393",
  // Bengaluru, India — the group's base.
  areaServed: "IN",
  social: [
    "https://www.linkedin.com/company/jcitl-pvt-ltd",
    "https://x.com/JCiTLOfficial",
  ],
  keywords: [
    "JCiTL",
    "JCiTL group",
    "parent company",
    "holding company",
    "advisory",
    "venture capital",
    "private equity",
    "mergers and acquisitions",
    "M&A advisory",
    "startup fundraising",
    "transaction advisory",
    "due diligence",
    "Bangalore startups",
    "Bengaluru venture capital",
    "India fundraising",
    "family office investment",
    "IT services",
  ],
} as const;

// The group's advisory practice, operating under its own brand/domain.
export const ADVISORY_URL = "https://jcitladvisory.com";

type PageMetaInput = {
  /** Page title fragment; rendered through the "%s · JCiTL" template. */
  title: string;
  description: string;
  /** Route path, e.g. "/contact" or "/" for home. */
  path: string;
  /**
   * Absolute <title> that bypasses the template. Use for the home page so it
   * doesn't become "Home · JCiTL".
   */
  absoluteTitle?: string;
};

/**
 * Builds a complete per-page Metadata object: canonical URL plus matching
 * Open Graph and Twitter cards. Open Graph / Twitter images are supplied
 * automatically by the file-based `opengraph-image` / `twitter-image` routes,
 * so they are intentionally not set here.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
}: PageMetaInput): Metadata {
  const url = path === "/" ? SITE.url : `${SITE.url}${path}`;
  const socialTitle = absoluteTitle ?? `${title} · ${SITE.name}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url,
      siteName: SITE.name,
      title: socialTitle,
      description,
      locale: SITE.locale,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      site: SITE.twitterHandle,
      creator: SITE.twitterHandle,
    },
  };
}

/** Organization schema — powers Google's knowledge panel / brand entity. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    logo: `${SITE.url}/logo/white_logo.png`,
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.telephone,
    sameAs: SITE.social,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE.email,
      telephone: SITE.telephone,
      areaServed: SITE.areaServed,
      availableLanguage: ["English"],
    },
    subOrganization: [
      {
        "@type": "Organization",
        name: "JCiTL Advisory",
        url: ADVISORY_URL,
      },
    ],
  };
}

/** WebSite schema — establishes the site entity and its name for sitelinks. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    publisher: { "@id": `${SITE.url}/#organization` },
    inLanguage: "en",
  };
}

/** BreadcrumbList schema — enables breadcrumb rich results in search. */
export function breadcrumbSchema(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.path === "/" ? SITE.url : `${SITE.url}${item.path}`,
    })),
  };
}
