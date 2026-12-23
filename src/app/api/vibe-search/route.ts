import { NextRequest, NextResponse } from "next/server";
import { catalog } from "@/data/catalog";
import { parseVibe, scoreProducts } from "@/lib/ai-matcher";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const query = typeof body?.query === "string" ? body.query.trim() : "";

  if (!query) {
    return NextResponse.json({ error: "A vibe query is required" }, { status: 400 });
  }

  const parsed = parseVibe(query);
  const results = scoreProducts(catalog, query).slice(0, 24);

  return NextResponse.json({
    query,
    interpreted: {
      occasion: parsed.occasion,
      fabric: parsed.fabric,
      weather: parsed.weather,
      colors: parsed.colors,
    },
    results,
  });
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";
  if (!query) {
    return NextResponse.json({ error: "A vibe query is required" }, { status: 400 });
  }

  const parsed = parseVibe(query);
  const results = scoreProducts(catalog, query).slice(0, 24);

  return NextResponse.json({
    query,
    interpreted: {
      occasion: parsed.occasion,
      fabric: parsed.fabric,
      weather: parsed.weather,
      colors: parsed.colors,
    },
    results,
  });
}
