"use client";

import Link from "next/link";
import { Heart, Search, ShoppingBag, User } from "lucide-react";
import { useEffect, useState } from "react";
import { useBagStore } from "@/hooks/useBag";
import { useRouter } from "next/navigation";

export function Header() {
  const [mounted, setMounted] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const router = useRouter();
  const storedCount = useBagStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  const count = mounted ? storedCount : 0;
  const setBagOpen = useBagStore((state) => state.setOpen);

  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-[1440px] items-center gap-8 px-4 md:px-8">
        <Link href="/" className="text-xl font-semibold tracking-[0.24em]">VELA</Link>
        <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.12em] md:flex">
          <Link href="/?cat=dresses">Women</Link>
          <Link href="/?cat=tops">Men</Link>
          <Link href="/?cat=footwear">Footwear</Link>
          <Link href="/?cat=accessories">Accessories</Link>
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <button type="button" aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen((open) => !open)} className="grid size-10 place-items-center"><Search size={19} /></button>
          <Link href="/wishlist" aria-label="Wishlist" className="grid size-10 place-items-center"><Heart size={19} /></Link>
          <Link href="/profile" aria-label="Profile" className="hidden size-10 place-items-center sm:grid"><User size={19} /></Link>
          <button type="button" onClick={() => setBagOpen(true)} aria-label={`Open bag with ${count} items`} className="relative grid size-10 place-items-center">
            <ShoppingBag size={20} />
            {count > 0 && <span className="absolute right-0 top-0 grid size-5 place-items-center rounded-full bg-[#ff3f6c] text-[10px] font-bold text-white">{count}</span>}
          </button>
        </div>
      </div>
      {searchOpen && (
        <form onSubmit={(event) => { event.preventDefault(); setSearchOpen(false); router.push(search ? `/?q=${encodeURIComponent(search)}` : "/"); }} className="border-t border-stone-200 px-4 py-3 md:px-8">
          <input autoFocus value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products" className="mx-auto block h-11 w-full max-w-[1440px] border-b border-stone-400 outline-none" />
        </form>
      )}
    </header>
  );
}
