import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import { changeAdminPassword } from "@/lib/db";

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
    const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";

    if (!currentPassword || newPassword.length < 12) {
      return NextResponse.json(
        { error: "Provide your current password and a new password of at least 12 characters." },
        { status: 400 }
      );
    }

    const updated = await changeAdminPassword(auth.user.adminId, currentPassword, newPassword);
    if (!updated) {
      return NextResponse.json({ error: "Current password is incorrect." }, { status: 401 });
    }

    return NextResponse.json({
      ok: true,
      message: "Admin password updated. Other sessions have been signed out.",
    });
  } catch {
    return NextResponse.json({ error: "Unable to update password." }, { status: 500 });
  }
}
