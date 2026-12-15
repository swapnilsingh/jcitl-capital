# JCiTL — parent group website (jcitl.com)

This is a brand-new codebase for **jcitl.com**, built after the original
advisory business moved to **jcitladvisory.com**. It reuses the visual
identity (logo, dark/gold theme, typography, animation language) of the
previous jcitl.com codebase, but the content is new: jcitl.com is now
positioned as the parent company of a group of specialist businesses:
**Advisory, Venture Capital, Private Equity, Mergers & Acquisitions**, and the
upcoming **JCiTL IT Service Private Limited** (IT Services, coming soon).

The original `jcitl-website` and `jcitl-main-website` folders were **not**
modified in any way — this project lives entirely on its own.

## Stack

Same stack as the original site: Next.js (App Router) + TypeScript +
Tailwind CSS v4 + GSAP/ScrollTrigger + Motion (Framer) + Lenis smooth scroll.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in the values below
npm run dev
```

Open http://localhost:3000.

## Environment variables

The contact form (`/contact`) posts to `/api/contact`, which forwards
submissions to a Google Sheets Apps Script webhook (same mechanism as the
original site). Until you configure `GOOGLE_SHEETS_WEBHOOK_URL`, the form
will return a "not configured" error — see `.env.example` for all three
variables (Sheets webhook, and optional Cloudflare Turnstile captcha keys).

## Content

All page copy lives in `src/content/*.json`, aggregated through
`src/content/site.ts` — the same pattern as the original site. Edit the JSON
files to change copy without touching components.

- `global.json` — nav (Businesses, About, Careers, Contact) + footer
- `home.json` — the landing page sections (hero, businesses, closing CTA)
- `about.json` — the About and Leadership sections on the home page
- `contact.json` — contact page copy, channels and steps

## Pages

The site is deliberately lean: one landing page plus Contact, Careers and the
legal pages.

- `/` — the landing page, with sections `#businesses`, `#about` and
  `#leadership`, and a closing call to action
- `/contact`, `/careers`
- `/privacy-policy`, `/terms-of-use`, `/cookie-policy`

The old standalone `/about` and `/businesses` routes were removed.
`next.config.ts` permanently redirects them to `/#about` and `/#businesses`.
The old `/cookie-rejected` page was removed too, because rejecting cookies no
longer closes the site; it redirects to `/cookie-policy`.

The **Advisory** business links out to `https://jcitladvisory.com` since it
runs its own site. The other businesses currently route enquiries to
`/contact`; adjust this once each business's own lead-gen is decided.

## Before you launch — please review

This was drafted content, not legal or business copy that's been signed off.
Before going live:

1. **Legal pages.** The Cookie Policy and Privacy Policy are carried over
   near-verbatim from the previous site (they were already generic/website
   boilerplate, not specific to the old business model). The **Terms of
   Use** was rewritten from scratch, because the original was a
   Founder/Investor matching-platform agreement (success fees,
   non-circumvention clauses, SEBI intermediary disclaimers) that no longer
   applies to a parent/holding-company site. All three still carry the
   original entity details (JCiTL (OPC) Private Limited, its CIN, registered
   address, and Bengaluru arbitration seat) — **please confirm these are
   still correct for the entity that will own jcitl.com** once the group
   structure (parent + jcitladvisory.com subsidiary) is finalised, and have
   a lawyer sign off before publishing.
2. **Team/leadership section** only features the Managing Director (using
   the same photo from the original site). Add any other leadership you want
   featured in the home page's Leadership section (`about.json`).
3. **Social links** (`global.json` → `footer.social`) were carried over
   unchanged (LinkedIn/X/YouTube). Confirm whether these accounts should stay
   with the parent brand or move to JCiTL Advisory.
4. **Careers page** no longer embeds the old Dover job board (that
   integration belonged to the old business account) — it's currently a
   simple "write to us" placeholder. Wire up a real careers page/ATS when
   ready.
5. **Contact form webhook** — set up a fresh Google Sheet + Apps Script (or
   swap in a different backend) for this new domain; don't point it at the
   old business's sheet.

## Assets reused from the original site

- `public/logo/*` — the JCiTL logo (all variants)
- `public/favicon.ico`
- `public/team/swapnil-singh-MD.jpeg` — the Managing Director's photo

No other original assets (office photo, hero video, frame sequences) were
copied over — the new hero uses a CSS/SVG treatment instead of photography,
so there's one less dependency on old-business imagery.
