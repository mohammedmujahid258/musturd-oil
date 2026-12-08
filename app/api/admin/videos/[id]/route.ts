import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import { deletePreparationVideoById } from "@/lib/db";

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await params;
  const deleted = await deletePreparationVideoById(id);
  if (!deleted) {
    return NextResponse.json({ error: "Video not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
