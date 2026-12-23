"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import type { Product } from "@/types/product";

export function CompleteLookDrawer({
  open,
  onClose,
  product,
  complements,
  onSaveFullLook,
}: {
  open: boolean;
  onClose: () => void;
  product: Product | null;
  complements: Product[];
  onSaveFullLook?: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  const outfitTotal = product ? product.price + complements.reduce((sum, item) => sum + item.price, 0) : 0;

  return (
    <AnimatePresence>
      {open && product && (
        <>
          <motion.button
            aria-label="Close complete the look drawer"
            className="fixed inset-0 z-40 bg-stone-950/35"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="complete-look-title"
            className="fixed bottom-0 right-0 top-0 z-50 w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <div className="flex items-center justify-between">
              <h2 id="complete-look-title" className="text-xl font-medium">Complete the Look</h2>
              <button ref={closeRef} type="button" onClick={onClose} aria-label="Close drawer" className="grid size-10 place-items-center rounded-full border border-stone-200">
                <X size={18} />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {[product, ...complements].map((item) => (
                <article key={item.id} className={item.id === product.id ? "col-span-2" : ""}>
                  <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
                    <Image src={item.images.primary} alt={item.title} fill sizes="(max-width: 768px) 50vw, 300px" className="object-cover" />
                  </div>
                  <p className="mt-2 text-sm">{item.title}</p>
                  <p className="text-xs text-stone-500">₹{item.price.toLocaleString("en-IN")}</p>
                </article>
              ))}
            </div>

            <div className="mt-8 flex items-end justify-between border-t border-stone-200 pt-5">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-stone-500">Outfit total</p>
                <p className="mt-1 text-2xl">₹{outfitTotal.toLocaleString("en-IN")}</p>
              </div>
              <button type="button" onClick={onSaveFullLook} className="rounded-full bg-stone-950 px-5 py-3 text-sm text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Save Full Look</button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
