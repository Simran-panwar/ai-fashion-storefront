"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BagDrawer } from "@/components/drawers/BagDrawer";
import { useWishlistStore } from "@/hooks/useWishlist";
import { catalog } from "@/data/catalog";

export default function WishlistPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const storedIds = useWishlistStore((state) => state.ids);
  const ids = mounted ? storedIds : [];
  const items = catalog.filter((product) => ids.includes(product.id));

  return (
    <>
      <Header />
      <main className="mx-auto min-h-[60vh] max-w-[1440px] px-4 py-12 md:px-8">
        <h1 className="text-3xl font-medium">Wishlist</h1>
        {items.length === 0 ? (
          <p className="mt-8 text-sm text-stone-500">Your wishlist is empty. Tap the heart on a product to save it.</p>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {items.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <div className="relative aspect-[3/4] bg-stone-100">
                  <Image src={product.images.primary + "?auto=format&fit=crop&w=700&q=80"} alt={product.title} fill unoptimized className="object-cover" />
                </div>
                <p className="mt-3 text-sm font-medium">{product.title}</p>
                <p className="text-sm">₹{product.price.toLocaleString("en-IN")}</p>
              </Link>
            ))}
          </div>
        )}
      </main>
      <BagDrawer />
      <Footer />
    </>
  );
}
