import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, phone, message, name, course, preferredDate, notes, type } = body;

    if (!email || (!message && !course)) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const displayName = name || `${firstName ?? ""} ${lastName ?? ""}`.trim();
    const isClassRequest = type === "class-request";
    const subject = isClassRequest
      ? `Class Request: ${course} — ${displayName}`
      : `Contact Form: ${displayName}`;

    const textBody = isClassRequest
      ? `Class Request\n\nName: ${displayName}\nEmail: ${email}\nPhone: ${phone ?? "—"}\nCourse: ${course}\nPreferred Date: ${preferredDate ?? "—"}\nNotes: ${notes ?? "—"}`
      : `Contact Form\n\nName: ${displayName}\nEmail: ${email}\nPhone: ${phone ?? "—"}\nMessage:\n${message}`;

    const toAddress = course?.toLowerCase().includes("texas") ? "texas@dodtc.com" : "info@dodtc.com";

    await resend.emails.send({
      from: "DoDTC Website <noreply@dodtc.com>",
      to: [toAddress],
      replyTo: email,
      subject,
      text: textBody,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
