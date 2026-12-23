import type { Product, SearchResult } from "@/types/product";

export interface ParsedVibe {
  query: string;
  tokens: string[];
  occasion: string[];
  fabric: string[];
  weather: string[];
  colors: string[];
}

const OCCASIONS = ["brunch", "wedding", "cocktail", "coffee", "work", "gallery", "dinner", "resort", "commute", "travel", "concert", "weekend"];
const FABRICS = ["linen", "cotton", "silk", "knit", "cashmere", "leather", "satin", "denim"];
const WEATHER = ["summer", "monsoon", "winter", "rain"];
const COLORS = ["black", "white", "blue", "indigo", "green", "olive", "red", "rose", "pink", "cobalt", "cream", "sage"];

function unique(values: string[]) {
  return [...new Set(values)];
}

export function parseVibe(query: string): ParsedVibe {
  const normalized = query.toLowerCase();
  const tokens = unique(normalized.match(/[a-z]+/g) ?? []);
  const include = (values: string[]) => values.filter((value) => normalized.includes(value));

  return {
    query,
    tokens,
    occasion: include(OCCASIONS),
    fabric: include(FABRICS),
    weather: include(WEATHER),
    colors: include(COLORS),
  };
}

export function scoreProducts(products: Product[], query: string): SearchResult[] {
  const parsed = parseVibe(query);
  const queryTerms = [...parsed.tokens, ...parsed.occasion, ...parsed.fabric, ...parsed.weather, ...parsed.colors];

  return products.map((product) => {
    const searchable = [
      product.title,
      product.brand,
      product.category,
      ...product.tags,
      ...product.aiSignals.occasion,
      ...product.aiSignals.season,
      product.aiSignals.vibeSummary,
      ...parsed.tokens,
    ].join(" ").toLowerCase();

    const reasons: string[] = [];
    let score = 0;

    for (const term of queryTerms) {
      if (searchable.includes(term)) {
        score += term.length > 5 ? 12 : 8;
        reasons.push(`Matches ${term}`);
      }
    }

    for (const occasion of parsed.occasion) {
      if (product.aiSignals.occasion.some((value) => value.toLowerCase().includes(occasion))) {
        score += 18;
        reasons.push(`Suitable for ${occasion}`);
      }
    }

    for (const season of parsed.weather) {
      if (product.aiSignals.season.some((value) => value.toLowerCase().includes(season))) {
        score += 14;
        reasons.push(`Appropriate for ${season}`);
      }
    }

    return {
      ...product,
      matchScore: query.trim() ? Math.min(99, 18 + score) : 50,
      matchReasons: unique(reasons).slice(0, 3),
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
}
