import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import { getSiteContent, updateSiteContent } from "@/lib/db";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ siteContent: await getSiteContent() });
}

export async function PUT(request: NextRequest) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const current = await getSiteContent();
    const updated = await updateSiteContent({
      heroBadge: String(body.heroBadge ?? current.heroBadge).trim(),
      heroTitle: String(body.heroTitle ?? current.heroTitle).trim(),
      heroSubtitle: String(body.heroSubtitle ?? current.heroSubtitle).trim(),
      heroBannerImage: String(body.heroBannerImage ?? current.heroBannerImage).trim(),
      culinaryBannerImage: String(body.culinaryBannerImage ?? current.culinaryBannerImage).trim(),
      aboutTitle: String(body.aboutTitle ?? current.aboutTitle).trim(),
      aboutBody: String(body.aboutBody ?? current.aboutBody).trim(),
      contactAddress: String(body.contactAddress ?? current.contactAddress).trim(),
      contactHours: String(body.contactHours ?? current.contactHours).trim(),
      contactPhone: String(body.contactPhone ?? current.contactPhone).trim(),
      contactEmail: String(body.contactEmail ?? current.contactEmail).trim(),
      whatsappNumber: String(body.whatsappNumber ?? current.whatsappNumber).trim(),
      dispatchNote: String(body.dispatchNote ?? current.dispatchNote).trim(),
      shippingFeeInr: Number(body.shippingFeeInr ?? current.shippingFeeInr),
      freeShippingThresholdInr: Number(
        body.freeShippingThresholdInr ?? current.freeShippingThresholdInr
      ),
    });
    return NextResponse.json({ ok: true, siteContent: updated });
  } catch {
    return NextResponse.json({ error: "Unable to update website content." }, { status: 400 });
  }
}
