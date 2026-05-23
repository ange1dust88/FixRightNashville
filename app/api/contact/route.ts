import { Resend } from "resend";
import type { NextRequest } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 3;
const recentRequests = new Map<string, number[]>();

const MAX_PHOTOS = 3;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
  "image/gif",
]);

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

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  try {
    const host = new URL(origin).hostname;
    return (
      host === "fixrightnashville.com" ||
      host === "www.fixrightnashville.com" ||
      host === "localhost" ||
      host.endsWith(".vercel.app")
    );
  } catch {
    return false;
  }
}

function getField(form: FormData, key: string): string {
  const v = form.get(key);
  return typeof v === "string" ? v.trim() : "";
}

export async function POST(req: NextRequest) {
  try {
    if (!isAllowedOrigin(req.headers.get("origin"))) {
      return Response.json({ error: "Forbidden" }, { status: 403 });
    }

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

    const form = await req.formData();

    if (getField(form, "website").length > 0) {
      return Response.json({ success: true, lead: false });
    }

    const name = getField(form, "name");
    const email = getField(form, "email");
    const phone = getField(form, "phone");
    const message = getField(form, "message");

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

    const photos = form
      .getAll("photos")
      .filter((v): v is File => v instanceof File);

    if (photos.length > MAX_PHOTOS) {
      return Response.json(
        { error: `Maximum ${MAX_PHOTOS} photos allowed.` },
        { status: 400 },
      );
    }
    for (const p of photos) {
      if (!ALLOWED_IMAGE_TYPES.has(p.type)) {
        return Response.json(
          { error: `Unsupported file type: ${p.name}` },
          { status: 400 },
        );
      }
      if (p.size > MAX_PHOTO_BYTES) {
        return Response.json(
          { error: `File too large: ${p.name}` },
          { status: 400 },
        );
      }
    }

    const attachments = await Promise.all(
      photos.map(async (p) => ({
        filename: p.name,
        content: Buffer.from(await p.arrayBuffer()),
      })),
    );

    await resend.emails.send({
      from: "FixRight Nashville <noreply@resend.dev>",
      to: "fixrightnashville@gmail.com",
      replyTo: email,
      subject: `New Quote Request from ${name}`,
      text: `New Request

Name: ${name}
Email: ${email}
Phone: ${phone}
Message: ${message}
Photos attached: ${photos.length}
`,
      html: `
          <h2>New Request</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
          <p><strong>Message:</strong> ${escapeHtml(message).replace(/\n/g, "<br>")}</p>
          <p><strong>Photos attached:</strong> ${photos.length}</p>
        `,
      attachments: attachments.length ? attachments : undefined,
    });

    return Response.json({ success: true, lead: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return Response.json(
      { error: "Unable to send your request. Please try again later." },
      { status: 500 },
    );
  }
}
