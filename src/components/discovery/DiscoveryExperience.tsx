"use client";

import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import type { Product } from "@/types/product";
import { BagDrawer } from "@/components/drawers/BagDrawer";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import Image from "next/image";
import { catalog } from "@/data/catalog";
import { FilterBar } from "./FilterBar";
import { VibeSearchBar } from "./VibeSearchBar";
import { ProductGrid } from "./ProductGrid";

export function DiscoveryExperience({ initialItems }: { initialItems: Product[] }) {
  const [state] = useQueryStates({
    q: parseAsString.withDefault(""),
    cat: parseAsString.withDefault(""),
    max: parseAsInteger,
  });

  const isExploring = Boolean(state.q || state.cat || state.max);
  const featured = catalog.slice(0, 8);

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-[1440px] px-4 pb-20 md:px-8">
      {!isExploring && (
        <>
          <section className="relative mt-5 overflow-hidden">
            <div className="relative aspect-[16/7] min-h-72">
              <Image src={featured[0].images.primary + "?auto=format&fit=crop&w=1600&q=85"} alt="New season fashion edit" fill unoptimized priority sizes="100vw" className="object-cover" />
              <div className="absolute inset-0 bg-black/25" />
              <div className="absolute inset-x-0 bottom-10 px-8 text-white md:px-14">
                <p className="text-xs font-semibold uppercase tracking-[0.24em]">The new season edit</p>
                <h1 className="mt-3 max-w-xl text-4xl font-medium md:text-6xl">Dress for the way you feel.</h1>
                <Link href="/?cat=dresses" className="mt-6 inline-block rounded-sm bg-white px-5 py-3 text-xs font-bold uppercase text-stone-950">Shop the edit</Link>
              </div>
            </div>
          </section>
          <section className="pt-14">
            <h2 className="text-2xl font-medium">Featured collections</h2>
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                ["Workwear", "outerwear"],
                ["Weekend", "tops"],
                ["Occasion", "dresses"],
                ["Everyday", "footwear"],
              ].map(([title, category]) => (
                <Link key={title} href={`/?cat=${category}`} className="group">
                  <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
                    <Image src={(featured.find((item) => item.category === category)?.images.primary ?? featured[0].images.primary) + "?auto=format&fit=crop&w=700&q=80"} alt={title} fill unoptimized sizes="25vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <p className="mt-3 text-sm font-semibold uppercase tracking-[0.12em]">{title}</p>
                </Link>
              ))}
            </div>
          </section>
          <section className="pt-14">
            <h2 className="text-2xl font-medium">Trending now</h2>
            <div className="mt-6"><ProductGrid initialItems={featured} query="" category="" /></div>
          </section>
        </>
      )}
      {isExploring && (
      <section className="py-10 md:py-14">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-stone-500">AI-native edit</p>
        <h1 className="mt-3 mb-8 max-w-xl text-4xl font-medium tracking-tight md:text-6xl">Find your kind of feeling.</h1>
        <VibeSearchBar />
        <div className="mt-6"><FilterBar /></div>
        <div className="pt-8"><ProductGrid initialItems={initialItems} query={state.q} category={state.cat} maxPrice={state.max} /></div>
      </section>
      )}
      <BagDrawer />
      </main>
      <Footer />
    </>
  );
}
