import { NextResponse } from "next/server";

const turnstileSecretKey = process.env.TURNSTILE_SECRET_KEY ?? process.env.RECAPTCHA_SECRET_KEY;

async function verifyTurnstile(token: string, remoteip?: string) {
  if (!turnstileSecretKey) return true;

  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      secret: turnstileSecretKey,
      response: token,
      ...(remoteip ? { remoteip } : {}),
    }),
  });

  if (!response.ok) return false;

  const data = (await response.json()) as { success?: boolean };
  return Boolean(data.success);
}

// Forwards contact-form submissions to the Google Apps Script web app
// (GOOGLE_SHEETS_WEBHOOK_URL in .env.local), which appends them to the sheet.
export async function POST(req: Request) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl || webhookUrl.includes("PASTE_YOUR")) {
    return NextResponse.json(
      { ok: false, error: "Form endpoint is not configured." },
      { status: 500 },
    );
  }

  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  // Honeypot — real users never fill this hidden field.
  if (data.website) return NextResponse.json({ ok: true });

  const turnstileToken = String(data.cfTurnstileResponse ?? "").trim();
  if (turnstileSecretKey && !turnstileToken) {
    return NextResponse.json(
      { ok: false, error: "Please complete the security check." },
      { status: 400 },
    );
  }

  if (turnstileSecretKey) {
    const isValid = await verifyTurnstile(turnstileToken);
    if (!isValid) {
      return NextResponse.json(
        { ok: false, error: "Security check failed." },
        { status: 400 },
      );
    }
  }

  const field = (key: string, max: number) =>
    String(data[key] ?? "").trim().slice(0, max);

  const payload = {
    name: field("name", 200),
    email: field("email", 200),
    mobile: field("mobile", 50),
    organisation: field("organisation", 200),
    role: field("role", 100),
    roleOther: field("roleOther", 300),
    message: field("message", 5000),
    source: field("source", 100),
  };

  if (
    !payload.name ||
    !payload.email ||
    !payload.organisation ||
    !payload.role ||
    !payload.message ||
    !payload.source
  ) {
    return NextResponse.json(
      { ok: false, error: "Please complete all required fields." },
      { status: 400 },
    );
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      // Apps Script runs doPost (writing the row), then 302-redirects to its
      // result page. We don't need that page — and following the redirect to
      // script.googleusercontent.com is flaky from serverless. A <400 status
      // means the submission was accepted, so treat it as success.
      redirect: "manual",
    });

    if (res.status < 400) return NextResponse.json({ ok: true });

    const body = await res.text().catch(() => "");
    console.error("Contact webhook non-OK:", res.status, body.slice(0, 300));
    return NextResponse.json(
      { ok: false, error: "Could not record the enquiry." },
      { status: 502 },
    );
  } catch (err) {
    console.error("Contact form forward failed:", err);
    return NextResponse.json(
      { ok: false, error: "Could not record the enquiry." },
      { status: 502 },
    );
  }
}
