# JCiTL Capital (capital.jcitl.com)

The website for **JCiTL Capital**, the capital business being built within the
JCiTL group. It is meant to be served at **capital.jcitl.com**. The group site,
**jcitl.com**, comes from the `jcitl-website` repository and links here.

JCiTL Capital is **not yet incorporated**. The copy must stay forward-looking:
no claim that it is incorporated, registered, licensed or raising money, no
fund sizes or returns, and nothing that reads as an offer to invest. The home
page carries a line saying so.

## What the site covers

- Advisory (runs today through JCiTL; links to jcitl.com/about)
- Venture Capital, Private Equity, Mergers & Acquisitions (planned)

## Stack

Next.js (App Router), TypeScript, Tailwind CSS v4, GSAP/ScrollTrigger, Motion
and Lenis, the same as jcitl.com.

```bash
npm install
npm run dev
```

## Pages

- `/`: the landing page, with sections `#businesses`, `#about` and `#leadership`
- `/contact`: email and phone channels (no form)

Careers and the legal pages live on jcitl.com. `next.config.ts` permanently
redirects `/careers`, `/privacy-policy`, `/terms-of-use` and `/cookie-policy`
there, and the footer links to them directly.

## Content

All copy lives in `src/content/*.json`, read through `src/content/site.ts`.
