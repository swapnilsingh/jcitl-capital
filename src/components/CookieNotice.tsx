"use client";

import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export const STORAGE_KEY = "jcitl-cookie-preference";

export type CookiePreference = "all" | "essential" | "rejected";

export function getStoredCookiePreference(): CookiePreference | null {
  if (typeof window === "undefined") return null;

  const value = window.localStorage.getItem(STORAGE_KEY);

  return value === "all" || value === "essential" || value === "rejected"
    ? value
    : null;
}

export function CookiePreferencesTrigger({
  className,
}: {
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("cookie-preferences-open"));
        }
      }}
      className={className}
    >
      Manage cookies
    </button>
  );
}

export function CookieAccessGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const rejected = getStoredCookiePreference() === "rejected";
    const rejectedPage = pathname === "/cookie-rejected";

    if (rejected && !rejectedPage) {
      router.replace("/cookie-rejected");
      setBlocked(true);
      return;
    }

    if (!rejected && rejectedPage) {
      router.replace("/");
    }

    setBlocked(false);
  }, [pathname, router]);

  if (blocked) {
    return null;
  }

  if (pathname === "/cookie-rejected") {
    return <>{children}</>;
  }

  return <>{children}</>;
}

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = getStoredCookiePreference();

    if (saved === "rejected") {
      if (window.location.pathname !== "/cookie-rejected") {
        window.location.replace("/cookie-rejected");
      }
      return;
    }

    setVisible(!saved);

    const handleOpen = () => setVisible(true);
    window.addEventListener("cookie-preferences-open", handleOpen);

    return () => {
      window.removeEventListener("cookie-preferences-open", handleOpen);
    };
  }, []);

  const setPreference = (preference: CookiePreference) => {
    window.localStorage.setItem(STORAGE_KEY, preference);
    window.dispatchEvent(
      new CustomEvent("cookie-preference-change", { detail: preference }),
    );
    setVisible(false);

    if (preference === "rejected") {
      window.location.replace("/cookie-rejected");
      return;
    }

    if (window.location.pathname === "/cookie-rejected") {
      window.location.replace("/");
    }
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 px-4">
      <div className="mx-auto max-w-5xl rounded-2xl border border-line-strong bg-bg-elev/95 p-4 shadow-[0_18px_55px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-fg">We use cookies to improve site performance and personalize experiences.</p>
            <p className="mt-1 text-sm text-fg-muted">
              Review our <Link href="/terms-of-use" className="text-fg underline decoration-from-font underline-offset-4 hover:text-accent">Terms of Use</Link>, <Link href="/privacy-policy" className="text-fg underline decoration-from-font underline-offset-4 hover:text-accent">Privacy Policy</Link>, and <Link href="/cookie-policy" className="text-fg underline decoration-from-font underline-offset-4 hover:text-accent">Cookie Policy</Link> and choose your preference.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setPreference("essential")}
              className="rounded-full border border-line-strong px-4 py-2 text-sm text-fg-muted transition-colors hover:border-fg hover:text-fg"
            >
              Essential only
            </button>
            <button
              type="button"
              onClick={() => setPreference("rejected")}
              className="rounded-full border border-line-strong px-4 py-2 text-sm text-fg-muted transition-colors hover:border-fg hover:text-fg"
            >
              Reject all
            </button>
            <button
              type="button"
              onClick={() => setPreference("all")}
              className="rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              Accept all
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ConsentAwareAnalytics() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const syncPreference = () => {
      const preference = getStoredCookiePreference();
      setEnabled(preference === "all");
    };

    syncPreference();
    window.addEventListener("cookie-preference-change", syncPreference);

    return () => {
      window.removeEventListener("cookie-preference-change", syncPreference);
    };
  }, []);

  return enabled ? <Analytics /> : null;
}
