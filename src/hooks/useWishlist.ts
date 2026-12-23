"use client";

import { useEffect, useRef, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useMutation } from "@tanstack/react-query";

interface WishlistState {
  ids: string[];
  add: (id: string) => void;
  remove: (id: string) => void;
  restore: (ids: string[]) => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      ids: [],
      add: (id) => set((state) => ({ ids: state.ids.includes(id) ? state.ids : [...state.ids, id] })),
      remove: (id) => set((state) => ({ ids: state.ids.filter((savedId) => savedId !== id) })),
      restore: (ids) => set({ ids }),
    }),
    { name: "vela-wishlist", partialize: (state) => ({ ids: state.ids }) },
  ),
);

async function saveWishlist(ids: string[]) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const response = await fetch("/api/wishlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ids }),
  });
  if (!response.ok) throw new Error("Unable to save wishlist");
}

export function useWishlist(onToast?: (message: string, undo: () => void) => void) {
  const [mounted, setMounted] = useState(false);
  const storedIds = useWishlistStore((state) => state.ids);
  const ids = mounted ? storedIds : [];
  const add = useWishlistStore((state) => state.add);
  const remove = useWishlistStore((state) => state.remove);
  const snapshotRef = useRef<string[]>(ids);

  const mutation = useMutation({
    mutationFn: saveWishlist,
    onError: () => useWishlistStore.getState().restore(snapshotRef.current),
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) mutation.mutate(ids);
  }, [ids, mounted]); // eslint-disable-line react-hooks/exhaustive-deps

  function toggle(id: string) {
    const wasSaved = ids.includes(id);
    const previousIds = ids;
    snapshotRef.current = previousIds;
    if (wasSaved) remove(id);
    else add(id);

    onToast?.(
      wasSaved ? "Removed from Closet" : "Saved to Closet",
      () => useWishlistStore.getState().restore(previousIds),
    );
  }

  return { ids, toggle, isSaving: mutation.isPending };
}
