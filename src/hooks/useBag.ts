"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types/product";

interface BagItem {
  product: Product;
  quantity: number;
}

interface BagState {
  items: BagItem[];
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (product: Product) => void;
  remove: (id: string) => void;
  changeQuantity: (id: string, quantity: number) => void;
}

export const useBagStore = create<BagState>()(
  persist(
    (set) => ({
      items: [],
      open: false,
      setOpen: (open) => set({ open }),
      add: (product) =>
        set((state) => {
          const existing = state.items.find((item) => item.product.id === product.id);
          return {
            items: existing
              ? state.items.map((item) =>
                  item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
                )
              : [...state.items, { product, quantity: 1 }],
          };
        }),
      remove: (id) => set((state) => ({ items: state.items.filter((item) => item.product.id !== id) })),
      changeQuantity: (id, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => item.product.id !== id)
              : state.items.map((item) =>
                  item.product.id === id ? { ...item, quantity } : item,
                ),
        })),
    }),
    { name: "vela-bag" },
  ),
);
