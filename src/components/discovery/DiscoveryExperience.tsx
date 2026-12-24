"use client";

import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import type { Product } from "@/types/product";
import { BagDrawer } from "@/components/drawers/BagDrawer";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import Image from "next/image";
import { catalog } from "@/data/catalog";
import { ProductGrid } from "./ProductGrid";
import { CampaignCarousel } from "./CampaignCarousel";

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
          <CampaignCarousel />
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
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
            {state.cat || state.q || "All products"}
          </p>
          <h1 className="mt-3 mb-8 text-4xl font-medium capitalize md:text-5xl">
            {state.cat ? `${state.cat} collection` : "Explore"}
          </h1>
          <ProductGrid initialItems={initialItems} query={state.q} category={state.cat} maxPrice={state.max} />
        </section>
      )}
      <BagDrawer />
      </main>
      <Footer />
    </>
  );
}
