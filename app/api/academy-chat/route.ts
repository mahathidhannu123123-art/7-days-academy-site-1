import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type ChatRequest = {
  message?: unknown;
  studentName?: unknown;
  contactNumber?: unknown;
  interestedCourse?: unknown;
  preferredContactMethod?: unknown;
};

const asTrimmedString = (value: unknown, maxLength: number) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

export async function POST(request: Request) {
  const webhookUrl = process.env.N8N_ACADEMY_WEBHOOK_URL;

  if (!webhookUrl) {
    return NextResponse.json({ reply: "The academy chat service is not configured yet.", status: "error" }, { status: 503 });
  }

  let input: ChatRequest;
  try {
    input = (await request.json()) as ChatRequest;
  } catch {
    return NextResponse.json({ reply: "Please send a valid message.", status: "error" }, { status: 400 });
  }

  const message = asTrimmedString(input.message, 1000);
  if (!message) {
    return NextResponse.json({ reply: "Please enter a question or enquiry.", status: "error" }, { status: 400 });
  }

  const payload = {
    message,
    studentName: asTrimmedString(input.studentName, 120),
    contactNumber: asTrimmedString(input.contactNumber, 40),
    interestedCourse: asTrimmedString(input.interestedCourse, 120),
    preferredContactMethod: asTrimmedString(input.preferredContactMethod, 40),
  };

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const data = (await response.json().catch(() => null)) as { reply?: unknown; status?: unknown } | null;
    if (!response.ok || typeof data?.reply !== "string" || !data.reply.trim()) {
      return NextResponse.json({ reply: "The academy team is temporarily unavailable. Please try again shortly.", status: "error" }, { status: 502 });
    }

    return NextResponse.json({ reply: data.reply, status: data.status === "success" ? "success" : "success" });
  } catch {
    return NextResponse.json({ reply: "The academy team is temporarily unavailable. Please try again shortly.", status: "error" }, { status: 502 });
  }
}
