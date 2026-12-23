import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || !Array.isArray(body.ids) || body.ids.some((id: unknown) => typeof id !== "string")) {
    return NextResponse.json({ error: "Invalid wishlist" }, { status: 400 });
  }
  return NextResponse.json({ ids: body.ids });
}
