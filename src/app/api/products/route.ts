import { NextRequest, NextResponse } from "next/server";
import { catalog } from "@/data/catalog";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const cursor = Number(searchParams.get("cursor") ?? "0");
  const limit = Math.min(Number(searchParams.get("limit") ?? "12"), 24);
  const category = searchParams.get("category");
  const max = searchParams.get("max");

  if (!Number.isFinite(cursor) || cursor < 0 || !Number.isFinite(limit) || limit < 1) {
    return NextResponse.json({ error: "Invalid pagination parameters" }, { status: 400 });
  }

  let filtered = [...catalog];
  if (category) {
    filtered = filtered.filter((product) => product.category === category);
  }
  if (max) {
    const maximum = Number(max);
    if (!Number.isFinite(maximum) || maximum < 0) {
      return NextResponse.json({ error: "Invalid maximum price" }, { status: 400 });
    }
    filtered = filtered.filter((product) => product.price <= maximum);
  }

  const items = filtered.slice(cursor, cursor + limit);
  const nextCursor = cursor + items.length < filtered.length ? cursor + items.length : null;

  return NextResponse.json({
    items,
    nextCursor,
  });
}
