import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/auth";
import { revokeCurrentAdminSession } from "@/lib/db";

export async function POST() {
  await revokeCurrentAdminSession();
  await clearSessionCookie();
  return NextResponse.json({ ok: true });
}
