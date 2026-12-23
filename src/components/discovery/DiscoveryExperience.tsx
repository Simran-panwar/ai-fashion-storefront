"use client";

import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import type { Product } from "@/types/product";
import { ShoppingBag } from "lucide-react";
import { useBagStore } from "@/hooks/useBag";
import { BagDrawer } from "@/components/drawers/BagDrawer";
import { FilterBar } from "./FilterBar";
import { VibeSearchBar } from "./VibeSearchBar";
import { ProductGrid } from "./ProductGrid";

export function DiscoveryExperience({ initialItems }: { initialItems: Product[] }) {
  const bagCount = useBagStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  const setBagOpen = useBagStore((state) => state.setOpen);
  const [state] = useQueryStates({
    q: parseAsString.withDefault(""),
    cat: parseAsString.withDefault(""),
    max: parseAsInteger,
  });

  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 pb-20 md:px-8">
      <header className="flex h-20 items-center justify-between border-b border-stone-200">
        <span className="text-lg font-semibold tracking-[0.24em]">VELA</span>
        <nav className="flex items-center gap-6 text-xs uppercase tracking-[0.18em] text-stone-500">
          <span>Discovery / Closet</span>
          <button type="button" onClick={() => setBagOpen(true)} className="relative grid size-10 place-items-center text-stone-900" aria-label={`Open bag with ${bagCount} items`}>
            <ShoppingBag size={21} />
            {bagCount > 0 && <span className="absolute right-0 top-0 grid size-5 place-items-center rounded-full bg-[#ff3f6c] text-[10px] font-bold text-white">{bagCount}</span>}
          </button>
        </nav>
      </header>
      <section className="py-10 md:py-14">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-stone-500">AI-native edit</p>
        <h1 className="mt-3 mb-8 max-w-xl text-4xl font-medium tracking-tight md:text-6xl">Find your kind of feeling.</h1>
        <VibeSearchBar />
      </section>
      <FilterBar />
      <div className="pt-8">
        <ProductGrid initialItems={initialItems} query={state.q} category={state.cat} maxPrice={state.max} />
      </div>
      <BagDrawer />
    </main>
  );
}
