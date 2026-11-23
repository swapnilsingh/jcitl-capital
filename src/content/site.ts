import globalContent from "./global.json";
import homeContent from "./home.json";
import aboutContent from "./about.json";
import businessesContent from "./businesses.json";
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

export type FundingSlice = {
  city: string;
  amount: number;
  pct: number;
  color: string;
  highlight?: boolean;
};

export type Vertical = {
  index: string;
  id: string;
  name: string;
  blurb: string;
  href: string;
  external?: boolean;
  status?: string;
};

export type BusinessFocus = { title: string; body: string };
export type Business = {
  id: string;
  kicker: string;
  title: string;
  lede: string;
  status?: string;
  focus: BusinessFocus[];
  cta: { label: string; href: string; external?: boolean };
};

// Shared chrome
export const nav = globalContent.nav as NavEntry[];
export const footer = globalContent.footer;

// Home
export const hero = homeContent.hero;
export const partners = homeContent.partners;
export const proof = homeContent.proof;
export const verticals = {
  ...homeContent.verticals,
  items: homeContent.verticals.items as Vertical[],
};
export const whyBangalore = {
  ...homeContent.whyBangalore,
  chart: {
    ...homeContent.whyBangalore.chart,
    slices: homeContent.whyBangalore.chart.slices as FundingSlice[],
  },
};
export const closerCta = homeContent.closerCta;

// Pages
export const about = aboutContent.about;
export const businessesHero = businessesContent.hero;
export const businesses = businessesContent.verticals as Business[];
export const contact = contactContent.contact;
