import { Resend } from "resend";
import type { NextRequest } from "next/server";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 3;
const recentRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (recentRequests.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );
  if (hits.length >= RATE_LIMIT_MAX) {
    recentRequests.set(ip, hits);
    return true;
  }
  hits.push(now);
  recentRequests.set(ip, hits);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
  website?: unknown;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      req.headers.get("x-real-ip") ??
      "unknown";

    if (isRateLimited(ip)) {
      return Response.json(
        { error: "Too many requests, please try again in a minute." },
        { status: 429 },
      );
    }

    const fd = await req.formData();
    const body: ContactPayload = {
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      message: fd.get("message"),
      website: fd.get("website"),
    };

    if (typeof body.website === "string" && body.website.length > 0) {
      return Response.json({ success: true, lead: false });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const message =
      typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !phone || !message) {
      return Response.json(
        { error: "Please fill in all fields." },
        { status: 400 },
      );
    }
    if (
      name.length > 100 ||
      email.length > 200 ||
      phone.length > 30 ||
      message.length > 5000
    ) {
      return Response.json({ error: "Field too long." }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return Response.json(
        { error: "Invalid email address." },
        { status: 400 },
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from: "FixRight Nashville <noreply@resend.dev>",
      to: "fixrightnashville@gmail.com",
      replyTo: email,
      subject: "New Quote Request",
      text: `New Request

Name: ${name}
Email: ${email}
Phone: ${phone}
Message: ${message}
`,
      html: `
          <h2>New Request</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
          <p><strong>Message:</strong> ${escapeHtml(message).replace(/\n/g, "<br>")}</p>
        `,
    });

    return Response.json({ success: true, lead: true });
  } catch (error) {
    const errMessage =
      error instanceof Error ? error.message : "Unknown error";
    return Response.json({ error: errMessage }, { status: 500 });
  }
}
