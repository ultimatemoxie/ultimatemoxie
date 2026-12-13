import { NextResponse } from "next/server";

type InquiryPayload = {
  name?: string;
  email?: string;
  whatsapp?: string;
  service?: string;
  timeline?: string;
  budget?: string;
  projectLink?: string;
  summary?: string;
};

const RECIPIENT_EMAIL = process.env.INQUIRY_TO_EMAIL ?? "ultimatemoxie290@gmail.com";

function clean(value: unknown, max = 1200): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function buildPlainText(data: Required<InquiryPayload>): string {
  return [
    `New Project Brief — Ultimate Moxie`,
    `----------------------------------------`,
    `Service: ${data.service}`,
    `Timeline: ${data.timeline || "Not specified"}`,
    `Budget: ${data.budget || "Not specified"}`,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `WhatsApp / Phone: ${data.whatsapp || "Not provided"}`,
    `Link / Reference: ${data.projectLink || "Not provided"}`,
    ``,
    `Project Brief:`,
    data.summary,
  ].join("\n");
}

export async function POST(request: Request) {
  let body: InquiryPayload;
  try {
    body = (await request.json()) as InquiryPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const data: Required<InquiryPayload> = {
    name: clean(body.name, 120),
    email: clean(body.email, 160),
    whatsapp: clean(body.whatsapp, 60),
    service: clean(body.service, 120) || "General Inquiry",
    timeline: clean(body.timeline, 80),
    budget: clean(body.budget, 80),
    projectLink: clean(body.projectLink, 300),
    summary: clean(body.summary, 2500),
  };

  if (!data.name || !data.email || !data.summary) {
    return NextResponse.json(
      { ok: false, error: "Please include your name, email, and a short project summary." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  const formattedText = buildPlainText(data);
  const resendKey = process.env.RESEND_API_KEY;
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT ?? process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

  if (resendKey) {
    try {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.INQUIRY_FROM_EMAIL ?? "Ultimate Moxie Portfolio <onboarding@resend.dev>",
          to: [RECIPIENT_EMAIL],
          reply_to: data.email,
          subject: `[Project Brief] ${data.service} — ${data.name}`,
          text: formattedText,
        }),
      });

      if (resendResponse.ok) {
        return NextResponse.json({ ok: true, mode: "delivered", channel: "resend", formattedText });
      }
    } catch {
      // Fall through to Formspree or direct handoff so valid leads are never blocked.
    }
  }

  if (formspreeEndpoint) {
    try {
      const formspreeResponse = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          _subject: `[Project Brief] ${data.service} — ${data.name}`,
          message: formattedText,
        }),
      });

      if (formspreeResponse.ok) {
        return NextResponse.json({ ok: true, mode: "delivered", channel: "formspree", formattedText });
      }
    } catch {
      // Fall through to handoff mode.
    }
  }

  return NextResponse.json({
    ok: true,
    mode: "handoff",
    formattedText,
  });
}
