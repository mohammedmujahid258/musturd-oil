import { NextRequest, NextResponse } from "next/server";
import { createEnquiry } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const inquiryType =
      typeof body.inquiryType === "string" ? body.inquiryType.trim() : "wholesale";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please provide your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please include at least 10 characters describing your inquiry." },
        { status: 400 }
      );
    }

    const referenceId = `INQ-${Date.now().toString().slice(-6)}`;
    const saved = await createEnquiry({
      referenceId,
      name,
      email,
      phone: phone || null,
      inquiryType,
      message,
    });

    return NextResponse.json({
      ok: true,
      referenceId: saved.referenceId,
      received: { name, email, phone: phone || null, inquiryType },
      message: `Thank you, ${name}. Your ${inquiryType} inquiry has been logged for our millhouse team.`,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try submitting the form again." },
      { status: 400 }
    );
  }
}
