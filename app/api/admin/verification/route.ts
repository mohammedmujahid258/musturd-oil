import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import { getVerificationConfig, updateVerificationConfig } from "@/lib/db";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ verification: await getVerificationConfig() });
}

export async function PUT(request: NextRequest) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const updated = await updateVerificationConfig({
      organicStatus: body.organicStatus === "certified" ? "certified" : "pending",
      organicBodyName: body.organicBodyName ? String(body.organicBodyName).trim() : null,
      organicCertNumber: body.organicCertNumber ? String(body.organicCertNumber).trim() : null,
      organicCertImageUrl: body.organicCertImageUrl
        ? String(body.organicCertImageUrl).trim()
        : null,
      fssaiNumber: body.fssaiNumber ? String(body.fssaiNumber).trim() : null,
      qrVerificationUrl: body.qrVerificationUrl ? String(body.qrVerificationUrl).trim() : null,
      labReports: Array.isArray(body.labReports) ? body.labReports : [],
    });
    return NextResponse.json({ ok: true, verification: updated });
  } catch {
    return NextResponse.json({ error: "Unable to update verification details." }, { status: 400 });
  }
}
