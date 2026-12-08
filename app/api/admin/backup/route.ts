import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import { exportDatabaseSnapshot, restoreDatabaseSnapshot } from "@/lib/db";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const snapshot = await exportDatabaseSnapshot();
  const filename = `sona-sarson-backup-${new Date().toISOString().slice(0, 10)}.json`;

  return new NextResponse(JSON.stringify(snapshot, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid backup JSON file." }, { status: 400 });
    }
    await restoreDatabaseSnapshot(body as Record<string, unknown>);
    return NextResponse.json({
      ok: true,
      message: "Database backup restored successfully.",
    });
  } catch {
    return NextResponse.json({ error: "Unable to restore database backup." }, { status: 400 });
  }
}
