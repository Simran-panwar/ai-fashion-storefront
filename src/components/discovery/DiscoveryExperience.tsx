"use client";

import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import type { Product } from "@/types/product";
import { FilterBar } from "./FilterBar";
import { VibeSearchBar } from "./VibeSearchBar";
import { ProductGrid } from "./ProductGrid";

export function DiscoveryExperience({ initialItems }: { initialItems: Product[] }) {
  const [state] = useQueryStates({
    q: parseAsString.withDefault(""),
    cat: parseAsString.withDefault(""),
    max: parseAsInteger,
  });

  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 pb-20 md:px-8">
      <header className="flex h-20 items-center justify-between border-b border-stone-200">
        <span className="text-lg font-semibold tracking-[0.24em]">VELA</span>
        <nav className="text-xs uppercase tracking-[0.18em] text-stone-500">Discovery / Closet</nav>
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
    </main>
  );
}
