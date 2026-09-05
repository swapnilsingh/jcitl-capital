"use client";

export default function CookieRejectedPage() {
  const handleAcceptCookies = () => {
    window.localStorage.setItem("jcitl-cookie-preference", "essential");
    window.dispatchEvent(
      new CustomEvent("cookie-preference-change", { detail: "essential" }),
    );
    window.location.href = "/";
  };

  const handleLeaveWebsite = () => {
    window.location.href = "https://www.google.com";
  };

  const handleContactUs = () => {
    window.location.href = "mailto:info@jcitl.com";
  };

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center px-6 py-20">
      <div className="w-full rounded-2xl border border-line-strong bg-bg-elev p-8 shadow-[0_18px_55px_rgba(0,0,0,0.35)]">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-fg-muted">
          Cookie consent
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-fg md:text-4xl">
          Website access is unavailable with this consent choice.
        </h1>
        <p className="mt-4 text-base leading-7 text-fg-muted">
          You rejected non-essential cookies and personal-data processing. To continue,
          please revisit the site and accept the cookies policy, or contact us for more
          information.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleAcceptCookies}
            className="rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-90"
          >
            Accept only essential cookies
          </button>
          <button
            type="button"
            onClick={handleLeaveWebsite}
            className="rounded-full border border-line-strong px-4 py-2 text-sm text-fg-muted transition-colors hover:border-fg hover:text-fg"
          >
            Leave website
          </button>
          <button
            type="button"
            onClick={handleContactUs}
            className="rounded-full border border-line-strong px-4 py-2 text-sm text-fg-muted transition-colors hover:border-fg hover:text-fg"
          >
            Contact us
          </button>
        </div>
      </div>
    </main>
  );
}
