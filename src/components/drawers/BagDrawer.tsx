"use client";

import Image from "next/image";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useBagStore } from "@/hooks/useBag";

function sizedUnsplashUrl(url: string) {
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}auto=format&fit=crop&w=300&q=75`;
}

export function BagDrawer() {
  const { items, open, setOpen, remove, changeQuantity } = useBagStore();
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  if (!open) return null;

  return (
    <>
      <button aria-label="Close bag" className="fixed inset-0 z-40 bg-stone-950/35" onClick={() => setOpen(false)} />
      <aside role="dialog" aria-modal="true" aria-label="Shopping bag" className="fixed bottom-0 right-0 top-0 z-50 w-full max-w-md overflow-y-auto bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-xl font-medium"><ShoppingBag size={20} /> Shopping Bag</h2>
          <button type="button" aria-label="Close bag" onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-full border">
            <X size={18} />
          </button>
        </div>
        {items.length === 0 ? (
          <div className="grid min-h-[60vh] place-items-center text-center">
            <div>
              <ShoppingBag className="mx-auto text-stone-300" size={44} />
              <p className="mt-4 font-medium">Your bag is empty</p>
              <p className="mt-1 text-sm text-stone-500">Add a product to see it here.</p>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-8 space-y-5">
              {items.map(({ product, quantity, size }) => (
                <article key={`${product.id}-${size}`} className="flex gap-4 border-b border-stone-200 pb-5">
                  <div className="relative h-28 w-20 shrink-0 bg-stone-100">
                    <Image src={sizedUnsplashUrl(product.images.primary)} alt={product.title} fill sizes="80px" unoptimized className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{product.title}</p>
                    <p className="mt-1 text-xs text-stone-500">{product.brand}</p>
                    <p className="mt-1 text-xs text-stone-500">Size: {size}</p>
                    <p className="mt-2 text-sm">₹{product.price.toLocaleString("en-IN")}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <button aria-label={`Decrease ${product.title} quantity`} onClick={() => changeQuantity(product.id, size, quantity - 1)} className="grid size-7 place-items-center border"><Minus size={13} /></button>
                      <span className="text-sm">{quantity}</span>
                      <button aria-label={`Increase ${product.title} quantity`} onClick={() => changeQuantity(product.id, size, quantity + 1)} className="grid size-7 place-items-center border"><Plus size={13} /></button>
                      <button onClick={() => remove(product.id, size)} className="ml-auto text-xs underline">Remove</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8 border-t pt-5">
              <div className="flex justify-between"><span>Total</span><strong>₹{total.toLocaleString("en-IN")}</strong></div>
              <button className="mt-5 w-full rounded-sm bg-[#ff3f6c] py-3 font-semibold text-white">Place Order</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
