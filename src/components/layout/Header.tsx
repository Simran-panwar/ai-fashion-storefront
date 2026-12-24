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
      <div className="mx-auto flex h-20 max-w-[1440px] items-center gap-5 px-4 md:px-8">
        <Link href="/" className="text-xl font-semibold tracking-[0.24em]">VELA</Link>
        <nav className="hidden items-center gap-5 text-xs font-semibold uppercase tracking-[0.10em] lg:flex">
          <Link href="/?cat=dresses">Women</Link>
          <Link href="/?cat=tops">Men</Link>
          <Link href="/?cat=bottoms">Kids</Link>
          <Link href="/?cat=footwear">Footwear</Link>
          <Link href="/?cat=accessories">Accessories</Link>
        </nav>
        <form onSubmit={(event) => { event.preventDefault(); setSearchOpen(false); router.push(search ? `/?q=${encodeURIComponent(search)}` : "/"); }} className="hidden min-w-48 flex-1 md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={17} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search for products, brands and more" className="h-10 w-full rounded-sm bg-stone-100 pl-10 pr-3 text-xs outline-none ring-pink-300 focus:ring-2" />
          </div>
        </form>
        <div className="flex items-center gap-1">
          <button type="button" aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen((open) => !open)} className="grid size-10 place-items-center md:hidden"><Search size={19} /></button>
          <Link href="/wishlist" aria-label="Wishlist" className="grid size-12 place-items-center text-[9px] uppercase"><span><Heart className="mx-auto" size={18} />Wishlist</span></Link>
          <Link href="/profile" aria-label="Profile" className="hidden size-12 place-items-center text-[9px] uppercase sm:grid"><span><User className="mx-auto" size={18} />Profile</span></Link>
          <button type="button" onClick={() => setBagOpen(true)} aria-label={`Open bag with ${count} items`} className="relative grid size-12 place-items-center text-[9px] uppercase">
            <span><ShoppingBag className="mx-auto" size={18} />Bag
            {count > 0 && <span className="absolute right-1 top-0 grid size-4 place-items-center rounded-full bg-[#ff3f6c] text-[9px] font-bold text-white">{count}</span>}
            </span>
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
