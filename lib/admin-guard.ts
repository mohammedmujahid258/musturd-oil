import { NextResponse } from "next/server";
import { AdminSessionUser, getAdminSession } from "./db";

export async function requireAdminApi(): Promise<
  { ok: true; user: AdminSessionUser } | { ok: false; response: NextResponse }
> {
  const user = await getAdminSession();
  if (!user) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Unauthorized. Please sign in as admin." },
        { status: 401 }
      ),
    };
  }
  return { ok: true, user };
}
