import { NextRequest, NextResponse } from "next/server";
import { getCloudflareEnv } from "@/lib/cloudflare-env";

interface R2ObjectBody {
  arrayBuffer(): Promise<ArrayBuffer>;
  httpMetadata?: { contentType?: string };
}

interface R2BucketRead {
  get(key: string): Promise<R2ObjectBody | null>;
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ key: string[] }> }
) {
  const { key } = await params;
  const objectKey = key.join("/");

  try {
    const env = getCloudflareEnv();
    const bucket = env?.MEDIA_BUCKET as R2BucketRead | undefined;
    if (!bucket) {
      return NextResponse.json({ error: "Media bucket not configured." }, { status: 404 });
    }

    const obj = await bucket.get(objectKey);
    if (!obj) {
      return NextResponse.json({ error: "File not found." }, { status: 404 });
    }

    const buf = await obj.arrayBuffer();
    return new NextResponse(buf, {
      status: 200,
      headers: {
        "Content-Type": obj.httpMetadata?.contentType || "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "Unable to read media object." }, { status: 500 });
  }
}
