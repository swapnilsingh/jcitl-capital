"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { nav } from "@/content/site";
import { getLenis } from "@/lib/lenis";

// Soft black sampled from the logo — hover highlight chip.
const SOFT_BLACK = "#0d0d10";

function Chevron({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 4.5 6 7.5 9 4.5" />
    </svg>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  // Which top item's sections are expanded in the mobile menu (one at a time).
  const [expanded, setExpanded] = useState<string | null>(null);
  // Which nested section is expanded within the mobile menu.
  const [nestedExpanded, setNestedExpanded] = useState<string | null>(null);
  // Which desktop section is manually opened via click.
  const [openSection, setOpenSection] = useState<string | null>(null);

  const close = () => {
    setOpen(false);
    setExpanded(null);
    setNestedExpanded(null);
  };

  const toggleSection = (href: string) =>
    setOpenSection((value) => (value === href ? null : href));

  const isSectionOpen = (href: string) => openSection === href;

  const isItemOpen = (sections?: typeof nav[number]["sections"]) =>
    sections?.some((s) => isSectionOpen(s.href));

  // On the home page, "/" and "/#section" links scroll in place through Lenis
  // (scroll-margin clears the fixed nav). Elsewhere they navigate normally and the
  // sections' scroll-margin keeps headings clear of the nav on arrival.
  const handleHomeClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    close();

    if (window.location.pathname !== "/") return;
    if (href !== "/" && !href.startsWith("/#")) return;

    const id = href.startsWith("/#") ? href.slice(2) : "";
    const target = id ? document.getElementById(id) : null;
    if (id && !target) return;

    e.preventDefault();

    // Lenis already honours the sections' scroll-margin (scroll-mt-24), which
    // clears the fixed nav; only fall back to an explicit offset without one.
    const margin = target
      ? Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0
      : 0;
    const offset = margin ? 0 : -96;
    const lenis = getLenis();

    if (target) {
      if (lenis) lenis.scrollTo(target, { offset });
      else target.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    window.history.replaceState(null, "", id ? `/#${id}` : "/");
  };

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-6">
      <div className="w-full max-w-3xl">
        <div className="relative flex items-center justify-between gap-2 rounded-full py-2 pl-5 pr-2">
          {/* Frosted layer kept off the container so dropdowns can run their own blur. */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full border border-white/10 bg-white/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl backdrop-saturate-150"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/15 to-transparent opacity-60"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
          />

          <Link
            href="/"
            onClick={(e) => handleHomeClick(e, "/")}
            className="relative z-10 shrink-0"
            aria-label="JCiTL home"
          >
            <Image
              src="/logo/white_logo.png"
              alt="JCiTL"
              width={1000}
              height={1000}
              priority
              className="h-9 w-auto"
            />
          </Link>

          {/* Desktop nav — hover reveals a dropdown of section jump-links. */}
          <nav className="relative z-10 hidden items-center gap-0.5 md:flex">
            {nav.map((item) =>
              item.sections ? (
                <div
                  key={item.href}
                  className="group relative"
                  onMouseEnter={() => setOpenSection(null)}
                >
                  <Link
                    href={item.href}
                    onClick={(e) => {
                      setOpenSection(null);
                      handleHomeClick(e, item.href);
                    }}
                    className="relative flex items-center rounded-full px-3.5 py-2 text-sm text-fg-muted transition-colors group-hover:text-fg"
                  >
                    <span className="relative z-10">{item.label}</span>
                    {/* Dark highlight behind the hovered item. */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      style={{ backgroundColor: SOFT_BLACK }}
                    />
                  </Link>

                  {/* Wrapper only positions the dropdown; the panel itself manages hover/open interactivity. */}
                  <div className="absolute left-0 top-full z-20 w-72">
                    <div className={`relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-2 shadow-[0_16px_48px_rgba(0,0,0,0.45)] backdrop-blur-xl backdrop-saturate-150 transition-opacity duration-200 ${isItemOpen(item.sections) ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"}`}>
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/15 to-transparent opacity-60"
                      />
                      <div className="relative z-10">
                        {item.sections.map((s) => (
                          <div key={s.href} className="relative">
                            <div className="flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors hover:bg-white/10">
                              {s.children ? (
                                <button
                                  type="button"
                                  className="flex-1 text-left"
                                  onClick={() => toggleSection(s.href)}
                                >
                                  <span className="block text-sm text-fg">
                                    {s.label}
                                  </span>
                                </button>
                              ) : (
                                <Link href={s.href} className="flex-1">
                                  <span className="block text-sm text-fg">
                                    {s.label}
                                  </span>
                                </Link>
                              )}

                              {s.children ? (
                                <Chevron
                                  className={`h-4 w-4 text-fg-muted transition-transform duration-200 ${
                                    isSectionOpen(s.href) ? "-rotate-180" : ""
                                  }`}
                                />
                              ) : null}
                            </div>

                            {s.children && (
                              <div className={`mt-1 space-y-1 pl-4 ${
                                isSectionOpen(s.href) ? "block" : "hidden"
                              }`}>
                                {s.children.map((child) => (
                                  <Link
                                    key={child.href}
                                    href={child.href}
                                    className="block rounded-xl px-3 py-2 text-sm text-fg-muted transition-colors hover:bg-white/10"
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full px-3.5 py-2 text-sm text-fg-muted transition-colors hover:text-fg"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleHomeClick(e, item.href)}
                  className="rounded-full px-3.5 py-2 text-sm text-fg-muted transition-colors hover:text-fg"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <Link
            href="/contact"
            className="relative z-10 hidden rounded-full bg-accent px-5 py-2 text-sm font-medium text-bg hover:bg-accent-dim md:inline-flex"
          >
            Engage
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/10 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 block h-px w-5 bg-fg transition-transform duration-300 ${
                  open ? "top-1/2 rotate-45" : "top-0.5"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 block h-px w-5 bg-fg transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-px w-5 bg-fg transition-transform duration-300 ${
                  open ? "top-1/2 -rotate-45" : "bottom-0.5"
                }`}
              />
            </span>
          </button>
        </div>

        {/* Mobile menu — each item with sections expands to reveal its jump-links. */}
        <div
          className={`mt-2 overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-white/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl backdrop-saturate-150 transition-[max-height,opacity] duration-300 md:hidden ${
            open
              ? "max-h-[80vh] opacity-100"
              : "pointer-events-none max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col p-3">
            {nav.map((item) =>
              item.sections ? (
                <div
                  key={item.href}
                  className="border-b border-white/5 last:border-b-0"
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      onClick={close}
                      className="flex-1 rounded-xl px-4 py-3 text-base text-fg-muted hover:text-fg"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setExpanded((v) => (v === item.href ? null : item.href))
                      }
                      aria-label={`Toggle ${item.label} sections`}
                      aria-expanded={expanded === item.href}
                      className="flex h-11 w-11 items-center justify-center rounded-xl text-fg-muted hover:bg-white/5 hover:text-fg"
                    >
                      <Chevron
                        className={`h-4 w-4 transition-transform duration-200 ${
                          expanded === item.href ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <div
                    className={`overflow-hidden transition-[max-height] duration-300 ${
                      expanded === item.href ? "max-h-96" : "max-h-0"
                    }`}
                  >
                    <div className="flex flex-col pb-2 pl-3">
                      {item.sections.map((s) => (
                        <div key={s.href} className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Link
                              href={s.href}
                              onClick={close}
                              className="flex-1 rounded-lg px-4 py-2.5 hover:bg-white/5"
                            >
                              <span className="block text-sm text-fg-muted">
                                {s.label}
                              </span>
                            </Link>

                            {s.children ? (
                              <button
                                type="button"
                                onClick={() =>
                                  setNestedExpanded((v) =>
                                    v === s.href ? null : s.href,
                                  )
                                }
                                aria-label={`Toggle ${s.label} subsections`}
                                aria-expanded={nestedExpanded === s.href}
                                className="flex h-11 w-11 items-center justify-center rounded-xl text-fg-muted hover:bg-white/5 hover:text-fg"
                              >
                                <Chevron
                                  className={`h-4 w-4 transition-transform duration-200 ${
                                    nestedExpanded === s.href ? "rotate-180" : ""
                                  }`}
                                />
                              </button>
                            ) : null}
                          </div>

                          {s.children && (
                            <div
                              className={`overflow-hidden transition-[max-height] duration-300 ${
                                nestedExpanded === s.href ? "max-h-80" : "max-h-0"
                              }`}
                            >
                              <div className="space-y-1 pl-4">
                                {s.children.map((child) => (
                                  <Link
                                    key={child.href}
                                    href={child.href}
                                    onClick={close}
                                    className="rounded-lg px-4 py-2.5 text-sm text-fg-muted hover:bg-white/5"
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="rounded-xl px-4 py-3 text-base text-fg-muted hover:bg-white/5 hover:text-fg"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleHomeClick(e, item.href)}
                  className="rounded-xl px-4 py-3 text-base text-fg-muted hover:bg-white/5 hover:text-fg"
                >
                  {item.label}
                </Link>
              ),
            )}
            <Link
              href="/contact"
              onClick={close}
              className="mt-3 rounded-full bg-fg px-4 py-3 text-center text-sm font-medium text-bg"
            >
              Initiate engagement
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
