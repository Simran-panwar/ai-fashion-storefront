"use client";

import { useEffect, useRef, useState } from "react";
import type { Product } from "@/types/product";
import { useInfiniteProducts } from "@/hooks/useInfiniteProducts";
import { catalog } from "@/data/catalog";
import { useWishlist, useWishlistStore } from "@/hooks/useWishlist";
import { CompleteLookDrawer } from "@/components/drawers/CompleteLookDrawer";
import { ProductCard } from "./ProductCard";
import { ProductSkeleton } from "./ProductSkeleton";

export function ProductGrid({
  initialItems,
  query = "",
  category = "",
  maxPrice,
}: {
  initialItems: Product[];
  query?: string;
  category?: string;
  maxPrice?: number | null;
}) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Product | null>(null);
  const [toast, setToast] = useState<{ message: string; undo: () => void } | null>(null);
  const [bagCount, setBagCount] = useState(0);
  const { ids, toggle } = useWishlist((message, undo) => {
    setToast({ message, undo });
  });
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteProducts(query, category, maxPrice);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) fetchNextPage();
      },
      { rootMargin: "300px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const products = data?.pages.flatMap((page) => page.items) ?? (query ? [] : initialItems);
  const complements = selected
    ? selected.aiSignals.complementaryIds
        .map((id) => catalog.find((item) => item.id === id))
        .filter((item): item is Product => Boolean(item))
        .slice(0, 3)
    : [];

  return (
    <>
      <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-x-5">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            priority={index < 4}
            onCompleteLook={setSelected}
            saved={ids.includes(product.id)}
            onToggleSaved={toggle}
            onAddToCart={(item) => {
              setBagCount((count) => count + 1);
              setToast({ message: `${item.title} added to bag`, undo: () => setBagCount((count) => Math.max(0, count - 1)) });
            }}
          />
        ))}
        {isFetchingNextPage && Array.from({ length: 4 }, (_, index) => <ProductSkeleton key={index} />)}
      </div>
      <div ref={sentinelRef} className="h-px" aria-hidden="true" />
      {bagCount > 0 && <span className="fixed bottom-5 right-5 z-50 rounded-full bg-stone-950 px-4 py-2 text-sm text-white">Bag ({bagCount})</span>}
      <CompleteLookDrawer
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        product={selected}
        complements={complements}
        onSaveFullLook={() => {
          const add = useWishlistStore.getState().add;
          if (selected) add(selected.id);
          complements.forEach((item) => add(item.id));
          setToast({ message: "Saved full look to Closet", undo: () => useWishlistStore.getState().restore(ids) });
        }}
      />
      {toast && (
        <div role="status" className="fixed bottom-5 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-5 rounded-full bg-stone-950 px-5 py-3 text-sm text-white shadow-xl">
          <span>{toast.message}</span>
          <button type="button" onClick={() => { toast.undo(); setToast(null); }} className="font-semibold underline underline-offset-4">Undo</button>
          <button type="button" onClick={() => setToast(null)} aria-label="Dismiss notification" className="text-stone-400">×</button>
        </div>
      )}
    </>
  );
}
