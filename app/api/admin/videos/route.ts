import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import { getPreparationVideos, upsertPreparationVideo } from "@/lib/db";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ videos: await getPreparationVideos() });
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const title = String(body.title || "").trim();
    const videoUrl = String(body.videoUrl || "").trim();
    const shortDescription = String(body.shortDescription || "").trim();
    const stepNumber = String(body.stepNumber || "01").trim();

    if (!title || !videoUrl || !shortDescription) {
      return NextResponse.json(
        { error: "Title, video URL, and description are required." },
        { status: 400 }
      );
    }

    const id = String(body.id || "").trim() || `vid-${Date.now()}`;
    const saved = await upsertPreparationVideo({
      id,
      stepNumber,
      title,
      shortDescription,
      videoUrl,
      posterUrl: body.posterUrl ? String(body.posterUrl).trim() : undefined,
      durationLabel: body.durationLabel ? String(body.durationLabel).trim() : undefined,
    });

    return NextResponse.json({ ok: true, video: saved }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to save video." }, { status: 400 });
  }
}
