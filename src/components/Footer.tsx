import { nav, footer } from "@/content/site";
import { CookiePreferencesTrigger } from "./CookieNotice";
import { Kicker } from "./Kicker";
import { Wordmark } from "./Wordmark";

function SocialIcon({ label }: { label: string }) {
  const commonClassName = "h-5 w-5 shrink-0";

  switch (label.toLowerCase()) {
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={commonClassName}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M8.5 10.5v5" />
          <path d="M8.5 8.5v.01" />
          <path d="M12 15.5v-3.2a2 2 0 0 1 4 0v3.2" />
          <path d="M12 10.5v.01" />
        </svg>
      );
    case "x":
    case "twitter":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={commonClassName}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </svg>
      );
    case "youtube":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={commonClassName}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 7.5a3 3 0 0 0-2.1-2.1C17.1 4.8 12 4.8 12 4.8s-5.1 0-6.9.6A3 3 0 0 0 3 7.5 31 31 0 0 0 2.2 12c0 1.6.5 3.1 1.3 4.5a3 3 0 0 0 2.1 2.1C6.9 19.2 12 19.2 12 19.2s5.1 0 6.9-.6a3 3 0 0 0 2.1-2.1c.8-1.4 1.3-2.9 1.3-4.5-.1-1.6-.6-3.1-1.4-4.5Z" />
          <path d="M10 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return (
        <span className="text-[11px] font-medium uppercase tracking-[0.2em]">
          {label.slice(0, 2)}
        </span>
      );
  }
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-sm">
            <Wordmark className="h-20" />
            <p className="mt-5 text-sm leading-relaxed text-fg-muted">
              {footer.blurb}
            </p>
          </div>

          <div>
            <Kicker variant="section" className="text-fg">
              Navigate
            </Kicker>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="text-sm text-fg-muted hover:text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Kicker variant="section" className="text-fg">
              Contact
            </Kicker>
            <a
              href={`mailto:${footer.email}`}
              className="mt-5 block font-serif text-lg text-fg hover:text-accent"
            >
              {footer.email}
            </a>
            {footer.phones.map((p) => (
              <a
                key={p.href}
                href={p.href}
                className="mt-2 block font-serif text-lg text-fg hover:text-accent"
              >
                <span className="mr-2 align-middle font-sans text-[10px] uppercase tracking-[0.15em] text-fg-faint">
                  {p.label}
                </span>
                {p.value}
              </a>
            ))}
            <p className="mt-3 text-sm text-fg-faint">By appointment, globally.</p>

            <Kicker variant="section" className="mt-8 text-fg">
              Socials
            </Kicker>
            <ul className="mt-4 flex flex-wrap gap-3">
              {footer.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg-muted transition-colors hover:border-accent hover:text-accent"
                    aria-label={s.label}
                  >
                    <SocialIcon label={s.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-fg-faint sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <p>© {year} JCiTL. All rights reserved.</p>
            <a href="https://jcitl.com/terms-of-use" className="text-fg-muted transition-colors hover:text-fg">
              Terms of Use
            </a>
            <a href="https://jcitl.com/privacy-policy" className="text-fg-muted transition-colors hover:text-fg">
              Privacy Policy
            </a>
            <a href="https://jcitl.com/cookie-policy" className="text-fg-muted transition-colors hover:text-fg">
              Cookie Policy
            </a>
            <CookiePreferencesTrigger className="text-fg-muted transition-colors hover:text-fg" />
          </div>
          <p className="font-serif text-sm italic text-fg-muted">
            Elevating <span className="text-red">Value.</span> Leading with{" "}
            <span className="text-red">Integrity.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
