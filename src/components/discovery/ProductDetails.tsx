"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import type { Product } from "@/types/product";
import { useBagStore } from "@/hooks/useBag";
import { useWishlist } from "@/hooks/useWishlist";
import { BagDrawer } from "@/components/drawers/BagDrawer";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

function sizedUrl(url: string, width = 1200) {
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}auto=format&fit=crop&w=${width}&q=85`;
}

export function ProductDetails({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [activeImage, setActiveImage] = useState(product.images.primary);
  const { ids, toggle } = useWishlist();
  const saved = ids.includes(product.id);
  const addToBag = useBagStore((state) => state.add);

  const sizes = product.sizes?.length
    ? product.sizes
    : product.category === "footwear"
      ? ["UK 6", "UK 7", "UK 8", "UK 9"]
      : product.category === "accessories"
        ? ["One Size"]
        : ["XS", "S", "M", "L", "XL"];

  function addItem() {
    if (!selectedSize) return;
    addToBag(product, selectedSize);
  }

  const selectedOption = product.colorOptions?.find((option) => option.hex === selectedColor);
  const galleryImages = [
    activeImage,
    product.frontImage,
    product.leftImage,
    product.rightImage,
    selectedOption?.imageUrl,
  ].filter((url): url is string => Boolean(url))
    .filter((url, index, urls) => urls.indexOf(url) === index)
    .slice(0, 4);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1440px] px-4 pb-20 md:px-8">

      <div className="grid gap-10 pt-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(360px,.65fr)]">
        <section className="grid grid-cols-2 gap-3">
          {galleryImages.map((url) => (
            <button type="button" key={url} onClick={() => setActiveImage(url)} className="relative aspect-[3/4] overflow-hidden bg-stone-100">
              <Image src={sizedUrl(url)} alt={product.title} fill sizes="(max-width: 1024px) 50vw, 40vw" unoptimized className="object-cover" />
            </button>
          ))}
        </section>

        <section className="lg:sticky lg:top-8 lg:self-start">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-stone-500">{product.brand}</p>
          <h1 className="mt-2 text-2xl font-medium">{product.title}</h1>
          <p className="mt-1 text-sm text-stone-500">{product.description ?? product.aiSignals.vibeSummary}</p>
          <p className="mt-5 text-xl font-semibold">
            ₹{product.price.toLocaleString("en-IN")}{" "}
            <span className="ml-2 text-sm font-normal text-stone-400 line-through">₹{Math.round(product.price * 1.25).toLocaleString("en-IN")}</span>{" "}
            <span className="text-sm font-semibold text-orange-600">(20% OFF)</span>
          </p>
          <p className="mt-1 text-xs text-green-700">inclusive of all taxes</p>

          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em]">More colour</p>
            <div className="mt-3 flex gap-3">
              {(product.colorOptions?.length
                ? product.colorOptions
                : product.colors.map((hex) => ({ name: hex, hex, imageUrl: product.images.primary }))
              ).map((option) => (
                <button
                  type="button"
                  key={option.hex}
                  aria-label={`Select colour ${option.name}`}
                  aria-pressed={selectedColor === option.hex}
                  onClick={() => {
                    setSelectedColor(option.hex);
                    setActiveImage(option.imageUrl);
                  }}
                  className={`grid size-12 place-items-center rounded-full border-2 bg-white ${selectedColor === option.hex ? "border-stone-950" : "border-stone-200"}`}
                >
                  <span className="size-9 rounded-full border" style={{ backgroundColor: option.hex }} />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em]">Select size</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {sizes.map((size) => (
                <button type="button" key={size} aria-pressed={selectedSize === size} onClick={() => setSelectedSize(size)} className={`h-11 min-w-12 rounded-full border px-3 text-sm ${selectedSize === size ? "border-[#ff3f6c] bg-pink-50 text-[#ff3f6c]" : "border-stone-300"}`}>
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-[1fr_56px] gap-3">
            <button type="button" disabled={!selectedSize} onClick={addItem} className="h-12 rounded-sm bg-[#ff3f6c] text-sm font-bold text-white disabled:bg-stone-300">
              {selectedSize ? "ADD TO BAG" : "SELECT SIZE"}
            </button>
            <button type="button" aria-label={saved ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={saved} onClick={() => toggle(product.id)} className={`grid size-12 place-items-center rounded-sm border ${saved ? "border-[#ff3f6c] text-[#ff3f6c]" : "border-stone-300"}`}>
              <Heart size={20} fill={saved ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="mt-10 border-t border-stone-200 pt-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em]">Product Details</h2>
            <p className="mt-3 text-sm leading-6 text-stone-600">Designed for {product.aiSignals.occasion.slice(0, 3).join(", ") || "everyday wear"} with a {product.aiSignals.fitType.toLowerCase()} fit. {product.tags.join(", ") }.</p>
            <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 text-sm">
              <dt className="text-stone-500">Category</dt><dd className="capitalize">{product.category}</dd>
              <dt className="text-stone-500">Fit</dt><dd>{product.aiSignals.fitType}</dd>
              <dt className="text-stone-500">Season</dt><dd>{product.aiSignals.season.join(", ")}</dd>
              <dt className="text-stone-500">Fabric</dt><dd>{product.tags.find((tag) => ["linen", "cotton", "silk", "knit", "cashmere", "leather", "satin", "denim", "canvas", "nylon"].includes(tag)) ?? "Premium blended fabric"}</dd>
              <dt className="text-stone-500">Warranty</dt><dd>3 months manufacturing warranty</dd>
            </dl>
          </div>
        </section>
      </div>
      <BagDrawer />
      </main>
      <Footer />
    </>
  );
}
