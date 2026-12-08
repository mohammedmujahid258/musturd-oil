import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import { MediaKind, saveUploadedMedia } from "@/lib/media-storage";

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const kind = String(formData.get("kind") || "image") as MediaKind;

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }

    if (!["image", "video", "report"].includes(kind)) {
      return NextResponse.json({ error: "Invalid media kind." }, { status: 400 });
    }

    const saved = await saveUploadedMedia(file, kind);
    return NextResponse.json({ ok: true, ...saved }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
