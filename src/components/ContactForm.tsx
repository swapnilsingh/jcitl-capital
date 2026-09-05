"use client";

import { useEffect, useRef, useState } from "react";
import { footer } from "@/content/site";
import { Select } from "./Select";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: string | HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
          theme?: string;
        },
      ) => number;
      reset: (widgetId: number) => void;
    };
  }
}

const ROLE_OPTIONS = ["Founder or Startup", "Investor", "Partners", "Other"];
const SOURCE_OPTIONS = [
  "Referral (founder, investor, or partner)",
  "LinkedIn",
  "Search engine",
  "Press or media",
  "Event or conference",
  "Other",
];

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm({
  recipient = footer.email,
}: {
  recipient?: string;
}) {
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
  const [status, setStatus] = useState<Status>("idle");
  // Bumped after a successful send to remount (and so fully reset) the form.
  const [formKey, setFormKey] = useState(0);
  // `role` drives the conditional "Other" free-text field; the mandatory
  // dropdowns are validated on submit (a hidden input can't use `required`).
  const [role, setRole] = useState("");
  const [errRole, setErrRole] = useState(false);
  const [errSource, setErrSource] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaError, setCaptchaError] = useState<string | null>(null);
  const [captchaWidgetId, setCaptchaWidgetId] = useState<number | null>(null);
  const [hasRenderedTurnstile, setHasRenderedTurnstile] = useState(false);
  const turnstileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!turnstileSiteKey || hasRenderedTurnstile) return;

    const renderTurnstile = () => {
      const container = turnstileRef.current;
      if (!container) {
        setCaptchaError("Turnstile container is not ready.");
        return;
      }

      if (!window.turnstile) {
        setCaptchaError("Turnstile did not load. Refresh and try again.");
        return;
      }

      const widgetId = window.turnstile!.render(container, {
        sitekey: turnstileSiteKey,
        callback: (token: string) => {
          setCaptchaToken(token);
          setCaptchaError(null);
        },
        "expired-callback": () => {
          setCaptchaToken("");
          setCaptchaError("Turnstile expired. Please complete it again.");
        },
        "error-callback": () => {
          setCaptchaToken("");
          setCaptchaError("Turnstile failed. Please refresh.");
        },
        theme: "dark",
      });

      setCaptchaWidgetId(widgetId);
      setHasRenderedTurnstile(true);
    };

    if (window.turnstile) {
      renderTurnstile();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    script.defer = true;
    script.onload = renderTurnstile;
    script.onerror = () => {
      setCaptchaError("Turnstile script failed to load. Please try again later.");
    };
    document.body.appendChild(script);

    return () => {
      if (captchaWidgetId !== null && window.turnstile) {
        window.turnstile.reset(captchaWidgetId);
      }
    };
  }, [turnstileSiteKey, hasRenderedTurnstile, captchaWidgetId]);

  function reset() {
    setRole("");
    setErrRole(false);
    setErrSource(false);
    setFormKey((k) => k + 1);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Validate the mandatory dropdowns before anything else.
    const missingRole = !String(data.get("role") ?? "").trim();
    const missingSource = !String(data.get("source") ?? "").trim();
    setErrRole(missingRole);
    setErrSource(missingSource);
    if (missingRole || missingSource) return;

    if (turnstileSiteKey && !captchaToken) {
      setCaptchaError("Please complete the security check.");
      return;
    }

    setStatus("sending");
    setCaptchaError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(data.entries()),
          cfTurnstileResponse: captchaToken,
        }),
      });
      if (!res.ok) {
        const error = await res.json().catch(() => null);
        throw new Error(error?.error || `Request failed: ${res.status}`);
      }
      setStatus("sent");
    } catch (error) {
      setCaptchaError(
        error instanceof Error ? error.message : "Security check failed.",
      );
      setStatus("error");
    }
  }

  const inputClass =
    "w-full rounded-lg border border-line bg-bg-elev px-4 py-3 text-sm text-fg placeholder:text-fg-faint focus:border-accent focus:outline-none";
  const labelClass = "mb-2 block text-xs text-fg-muted";

  if (status === "sent") {
    return (
      <div className="rounded-lg border border-line bg-bg-elev px-6 py-10 text-center">
        <p className="font-serif text-lg text-fg">Enquiry received.</p>
        <p className="mt-2 text-sm leading-relaxed text-fg-muted">
          A principal will respond within two business days.
        </p>
        <button
          type="button"
          onClick={() => {
            reset();
            setStatus("idle");
          }}
          className="mt-6 text-sm text-fg-muted underline underline-offset-4 hover:text-fg"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form key={formKey} onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className={labelClass}>
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Your name"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="mobile" className={labelClass}>
          Mobile Number
        </label>
        <input
          id="mobile"
          name="mobile"
          type="tel"
          autoComplete="tel"
          placeholder="Optional"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="organisation" className={labelClass}>
          Organisation
        </label>
        <input
          id="organisation"
          name="organisation"
          type="text"
          required
          autoComplete="organization"
          placeholder="Company or fund"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="role" className={labelClass}>
          Enquiring as
        </label>
        <Select
          id="role"
          name="role"
          placeholder="Select one"
          options={ROLE_OPTIONS}
          invalid={errRole}
          onChange={(v) => {
            setRole(v);
            setErrRole(false);
          }}
        />
        {errRole && (
          <p className="mt-2 text-xs text-red">Please select an option.</p>
        )}
      </div>

      {role === "Other" && (
        <div>
          <label htmlFor="roleOther" className={labelClass}>
            Tell us more
          </label>
          <input
            id="roleOther"
            name="roleOther"
            type="text"
            placeholder="How are you enquiring?"
            className={inputClass}
          />
        </div>
      )}

      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="A brief on your interest"
          className={`${inputClass} resize-none`}
        />
      </div>

      <div>
        <label htmlFor="source" className={labelClass}>
          How did you find out about us
        </label>
        <Select
          id="source"
          name="source"
          placeholder="Select one"
          options={SOURCE_OPTIONS}
          invalid={errSource}
          onChange={() => setErrSource(false)}
        />
        {errSource && (
          <p className="mt-2 text-xs text-red">Please select an option.</p>
        )}
      </div>

      {/* Honeypot — hidden from people, filled only by bots. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {turnstileSiteKey && (
        <div className="space-y-2">
          <div id="turnstile-container" ref={turnstileRef} className="flex items-center" />
          {captchaError && (
            <p className="text-xs text-red">{captchaError}</p>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-bg hover:bg-accent-dim disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Submit"}
      </button>

      {status === "error" && (
        <p className="text-center text-sm leading-relaxed text-red">
          Something went wrong — please try again, or email us directly at{" "}
          <a href={`mailto:${recipient}`} className="underline underline-offset-4">
            {recipient}
          </a>
          .
        </p>
      )}
    </form>
  );
}
