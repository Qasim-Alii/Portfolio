import { NextResponse } from "next/server";

import { site } from "@/data/site";
import { siteUrl } from "@/lib/site-url";
import { buildBriefEmail } from "@/lib/brief-email";
import { gmailConfigured, sendFromGmail } from "@/lib/gmail";
import { services, timelines } from "@/components/contact/briefData";

/**
 * Sends the contact brief by email through Resend's HTTP API (no SDK needed).
 *
 * Env:
 *   RESEND_API_KEY      required — https://resend.com/api-keys
 *   CONTACT_TO_EMAIL    optional — inbox that receives briefs (defaults to site.email)
 *   CONTACT_FROM_EMAIL  optional — verified sender, e.g. "Portfolio <hello@yourdomain.com>".
 *                       Defaults to Resend's test sender, which only delivers to the
 *                       email address the Resend account was created with.
 *   GMAIL_USER, GMAIL_APP_PASSWORD
 *                       optional — when set, the visitor also gets a confirmation
 *                       copy of their brief from this Gmail account (see lib/gmail.ts).
 */

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

// Confirmation emails go to an address the visitor typed, so cap how many any
// single address can receive — this stops the form being used to send mail
// from Qasim's Gmail to strangers.
const RECIPIENT_WINDOW_MS = 24 * 60 * 60 * 1000;
const MAX_PER_RECIPIENT = 2;
const sentTo = new Map<string, number[]>();

function recipientLimited(address: string) {
  const key = address.toLowerCase();
  const now = Date.now();
  const recent = (sentTo.get(key) ?? []).filter((t) => now - t < RECIPIENT_WINDOW_MS);
  if (recent.length >= MAX_PER_RECIPIENT) return true;
  recent.push(now);
  sentTo.set(key, recent);
  return false;
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (str(body.website, 200)) return NextResponse.json({ ok: true });

  const name = str(body.name, 100);
  const email = str(body.email, 200);
  const details = str(body.details, 4000);
  const timeline = timelines.find((t) => t === body.timeline) ?? null;
  const picked = Array.isArray(body.services)
    ? services.filter((s) => (body.services as unknown[]).includes(s.id))
    : [];

  if (!name || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please add your name and a valid email." }, { status: 422 });
  }
  if (!picked.length && !details) {
    return NextResponse.json({ error: "Pick what you need or add a few details." }, { status: 422 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many messages — please try again later." }, { status: 429 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Email sending isn't configured yet." }, { status: 503 });
  }

  const brief = {
    name,
    email,
    needs: picked.map((s) => s.label),
    timeline,
    details,
    siteUrl,
    ownerName: site.name,
  };
  const { subject, text, html } = buildBriefEmail(brief, "owner");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL || site.email],
      reply_to: email,
      subject,
      text,
      html,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "Couldn't send right now." }, { status: 502 });
  }

  // Confirmation copy to the visitor, from Qasim's Gmail. Best effort: the
  // brief has already reached Qasim, so a failure here never fails the form.
  let confirmed = false;
  if (gmailConfigured && !recipientLimited(email)) {
    try {
      const copy = buildBriefEmail(brief, "client");
      await sendFromGmail({ to: email, fromName: site.name, ...copy });
      confirmed = true;
    } catch (err) {
      console.error("Gmail confirmation failed", err);
    }
  }

  return NextResponse.json({ ok: true, confirmed });
}
