import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import { getEnquiries, updateEnquiryStatus } from "@/lib/db";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ enquiries: await getEnquiries() });
}

export async function PATCH(request: NextRequest) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const id = Number(body.id);
    const status = body.status;
    if (!id || !["new", "in-progress", "resolved"].includes(status)) {
      return NextResponse.json({ error: "Invalid enquiry ID or status." }, { status: 400 });
    }
    const updated = await updateEnquiryStatus(id, status);
    if (!updated) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, enquiry: updated });
  } catch {
    return NextResponse.json({ error: "Unable to update enquiry." }, { status: 400 });
  }
}
