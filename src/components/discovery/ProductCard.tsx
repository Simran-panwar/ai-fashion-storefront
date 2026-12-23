"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import type { Product } from "@/types/product";

function sizedUnsplashUrl(url: string, width = 900) {
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}auto=format&fit=crop&w=${width}&q=80`;
}

export function ProductCard({
  product,
  priority = false,
  onCompleteLook,
  saved = false,
  onToggleSaved,
  onAddToCart,
}: {
  product: Product;
  priority?: boolean;
  onCompleteLook?: (product: Product) => void;
  saved?: boolean;
  onToggleSaved?: (id: string) => void;
  onAddToCart?: (product: Product) => void;
}) {
  const [showReason, setShowReason] = useState(false);
  const [hoverReady, setHoverReady] = useState(false);
  const [hoverFailed, setHoverFailed] = useState(false);
  return (
    <article className="group">
      <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
        <Image
          src={sizedUnsplashUrl(product.images.primary)}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          priority={priority}
          placeholder="blur"
          blurDataURL={product.images.blurDataURL}
          className={`object-cover transition-opacity duration-500 ${hoverReady && !hoverFailed ? "group-hover:opacity-0" : ""}`}
        />
        <Image
          src={sizedUnsplashUrl(product.images.hover)}
          alt=""
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          placeholder="blur"
          blurDataURL={product.images.blurDataURL}
          onLoad={() => setHoverReady(true)}
          onError={() => setHoverFailed(true)}
          className={`object-cover transition-opacity duration-500 ${hoverReady && !hoverFailed ? "opacity-0 group-hover:opacity-100" : "hidden"}`}
        />
        <button
          type="button"
          aria-label={`Save ${product.title}`}
          aria-pressed={saved}
          onClick={() => onToggleSaved?.(product.id)}
          className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/90 text-stone-900 backdrop-blur"
        >
          <Heart size={17} fill={saved ? "currentColor" : "none"} />
        </button>
        <button
          type="button"
          aria-expanded={showReason}
          onClick={() => setShowReason((visible) => !visible)}
          className="absolute left-3 top-3 rounded-full bg-stone-950 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white"
        >
          94% Match
        </button>
        {showReason && (
          <p role="status" className="absolute bottom-3 left-3 right-3 rounded-sm bg-white/95 p-2 text-xs leading-relaxed text-stone-800 backdrop-blur">
            {product.aiSignals.vibeSummary}; suited to {product.aiSignals.occasion.slice(0, 2).join(" and ")}.
          </p>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-stone-500">{product.brand}</p>
          <h2 className="mt-1 text-sm">{product.title}</h2>
        </div>
        <p className="shrink-0 text-sm">₹{product.price.toLocaleString("en-IN")}</p>
      </div>
      <div className="mt-3 flex gap-1.5" aria-label="Available colors">
        {product.colors.map((color) => (
          <span key={color} className="size-2.5 rounded-full border border-black/10" style={{ backgroundColor: color }} />
        ))}
      </div>
      {onCompleteLook && (
        <div className="mt-4 flex items-center gap-4">
          <button type="button" onClick={() => onCompleteLook(product)} className="text-xs uppercase tracking-[0.16em] underline underline-offset-4">
            Complete the Look
          </button>
          <button type="button" onClick={() => onAddToCart?.(product)} className="rounded-full bg-stone-950 px-4 py-2 text-xs text-white">
            Add to bag
          </button>
        </div>
      )}
    </article>
  );
}
