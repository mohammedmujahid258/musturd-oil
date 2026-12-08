import { NextRequest, NextResponse } from "next/server";
import { BATCH_CERTIFICATES } from "@/lib/data";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code")?.trim().toUpperCase();

  if (!code) {
    return NextResponse.json(
      { error: "Please provide a batch code such as RJ-408, RJ-412, or RJ-419." },
      { status: 400 }
    );
  }

  const certificate = BATCH_CERTIFICATES[code];
  if (!certificate) {
    return NextResponse.json(
      {
        error: `No harvest record found for "${code}". Active 2026 batches include RJ-408, RJ-412, and RJ-419.`,
      },
      { status: 404 }
    );
  }

  return NextResponse.json({ certificate });
}
