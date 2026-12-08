import { NextRequest, NextResponse } from "next/server";
import { setSessionCookie } from "@/lib/auth";
import { createInitialAdmin, hasAnyAdminUser } from "@/lib/db";

export async function GET() {
  const configured = await hasAnyAdminUser();
  return NextResponse.json({ needsSetup: !configured });
}

export async function POST(request: NextRequest) {
  try {
    const configured = await hasAnyAdminUser();
    if (configured) {
      return NextResponse.json(
        { error: "Initial admin setup is already complete." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid admin email." }, { status: 400 });
    }
    if (password.length < 12) {
      return NextResponse.json(
        { error: "Password must be at least 12 characters long." },
        { status: 400 }
      );
    }

    const result = await createInitialAdmin(email, password);
    await setSessionCookie(result.token);
    return NextResponse.json({ ok: true, user: { email: result.user.email } }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unable to complete initial setup.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
