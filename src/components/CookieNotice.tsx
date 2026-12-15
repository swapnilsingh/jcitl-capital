"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";

/*
 * Cookie consent: a banner with Essential only, Reject all and Accept all, and
 * a "Manage cookies" control in the footer that reopens it. The choice is kept
 * in the visitor's browser only (localStorage), which is essential storage.
 *
 * Choosing Reject all must not close the website: consent has to be optional,
 * so every page stays open whatever is chosen. Anything non-essential (such as
 * Vercel Analytics) goes inside <ConsentGate> so it loads only after the
 * visitor chooses Accept all.
 */

export const STORAGE_KEY = "jcitl-cookie-preference";
const CHANGE_EVENT = "cookie-preference-change";
const OPEN_EVENT = "cookie-preferences-open";

export type CookiePreference = "all" | "essential" | "rejected";

export function getStoredCookiePreference(): CookiePreference | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "all" || value === "essential" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
}

export function setCookiePreference(preference: CookiePreference) {
  try {
    window.localStorage.setItem(STORAGE_KEY, preference);
  } catch {
    // Storage blocked: the choice applies to this page view only.
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: preference }));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// "pending" during server rendering and hydration, so nothing consent-related
// renders until the browser's saved choice is known.
export function useCookiePreference(): CookiePreference | null | "pending" {
  return useSyncExternalStore<CookiePreference | null | "pending">(
    subscribe,
    getStoredCookiePreference,
    () => "pending",
  );
}

export function openCookiePreferences() {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT));
}

/** Renders its children only after the visitor has chosen Accept all. */
export function ConsentGate({ children }: { children: ReactNode }) {
  return useCookiePreference() === "all" ? <>{children}</> : null;
}

export function CookiePreferencesTrigger({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openCookiePreferences} className={className}>
      Manage cookies
    </button>
  );
}

const linkClass =
  "text-fg underline decoration-from-font underline-offset-4 hover:text-accent";
const secondaryButton =
  "rounded-full border border-line-strong px-4 py-2 text-sm text-fg-muted transition-colors hover:border-fg hover:text-fg";
const primaryButton =
  "rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-90";

export function CookieNotice() {
  const preference = useCookiePreference();
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const visible = preference !== "pending" && (preference === null || reopened);
  if (!visible) return null;

  const choose = (choice: CookiePreference) => {
    setCookiePreference(choice);
    setReopened(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie preferences"
      className="fixed inset-x-0 bottom-4 z-50 px-4"
    >
      <div className="mx-auto max-w-5xl rounded-2xl border border-line-strong bg-bg-elev/95 p-4 shadow-[0_18px_55px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-fg">We use cookies to improve site performance and personalize experiences.</p>
            <p className="mt-1 text-sm text-fg-muted">
              Review our <Link href="/terms-of-use" className={linkClass}>Terms of Use</Link>, <Link href="/privacy-policy" className={linkClass}>Privacy Policy</Link>, and <Link href="/cookie-policy" className={linkClass}>Cookie Policy</Link> and choose your preference.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => choose("essential")} className={secondaryButton}>
              Essential only
            </button>
            <button type="button" onClick={() => choose("rejected")} className={secondaryButton}>
              Reject all
            </button>
            <button type="button" onClick={() => choose("all")} className={primaryButton}>
              Accept all
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
