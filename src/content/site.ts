import globalContent from "./global.json";
import homeContent from "./home.json";
import aboutContent from "./about.json";
import contactContent from "./contact.json";

export type NavSection = {
  label: string;
  href: string;
  children?: NavSection[];
};

export type NavEntry = {
  label: string;
  href: string;
  sections?: NavSection[];
  external?: boolean;
};

export type BusinessCard = {
  index: string;
  id: string;
  name: string;
  blurb: string;
  tags: string[];
  /** Omitted for businesses that aren't open yet; the card renders unlinked. */
  href?: string;
  external?: boolean;
  status?: string;
};

// Shared chrome
export const nav = globalContent.nav as NavEntry[];
export const footer = globalContent.footer;

// Home
export const hero = homeContent.hero;
export const businessCards = {
  ...homeContent.businesses,
  items: homeContent.businesses.items as BusinessCard[],
};
export const closerCta = homeContent.closerCta;
export const about = aboutContent.about;

// Pages
export const contact = contactContent.contact;
