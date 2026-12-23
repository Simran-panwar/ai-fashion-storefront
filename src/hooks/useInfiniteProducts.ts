"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
export function useInfiniteProducts(query = "", category = "", maxPrice?: number | null) {
  return useInfiniteQuery({
    queryKey: ["products", query, category, maxPrice ?? ""] as const,
    queryFn: async ({ pageParam }) => {
      if (query) {
        const response = await fetch(`/api/vibe-search?q=${encodeURIComponent(query)}`);
        if (!response.ok) throw new Error("Unable to search vibes");
        const data = await response.json();
        return { items: data.results ?? [], nextCursor: null };
      }

      const params = new URLSearchParams({ cursor: String(pageParam), limit: "12" });
      if (category) params.set("category", category);
      if (maxPrice) params.set("max", String(maxPrice));
      const response = await fetch(`/api/products?${params}`);
      if (!response.ok) throw new Error("Unable to load products");
      return response.json();
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
  });
}
