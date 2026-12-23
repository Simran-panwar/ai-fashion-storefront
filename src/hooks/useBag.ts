"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types/product";

interface BagItem {
  product: Product;
  quantity: number;
  size: string;
}

interface BagState {
  items: BagItem[];
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (product: Product, size: string) => void;
  remove: (id: string, size: string) => void;
  changeQuantity: (id: string, size: string, quantity: number) => void;
}

export const useBagStore = create<BagState>()(
  persist(
    (set) => ({
      items: [],
      open: false,
      setOpen: (open) => set({ open }),
      add: (product, size) =>
        set((state) => {
          const existing = state.items.find((item) => item.product.id === product.id && item.size === size);
          return {
            items: existing
              ? state.items.map((item) =>
                  item.product.id === product.id && item.size === size ? { ...item, quantity: item.quantity + 1 } : item,
                )
              : [...state.items, { product, quantity: 1, size }],
          };
        }),
      remove: (id, size) => set((state) => ({ items: state.items.filter((item) => !(item.product.id === id && item.size === size)) })),
      changeQuantity: (id, size, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => !(item.product.id === id && item.size === size))
              : state.items.map((item) =>
                  item.product.id === id && item.size === size ? { ...item, quantity } : item,
                ),
        })),
    }),
    {
      name: "vela-bag",
      partialize: (state) => ({ items: state.items }),
      onRehydrateStorage: () => (state) => {
        if (state) state.open = false;
      },
    },
  ),
);
