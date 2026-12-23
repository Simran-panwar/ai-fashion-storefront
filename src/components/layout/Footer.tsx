export function Footer() {
  return (
    <footer className="mt-20 border-t border-stone-200 bg-stone-50">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-12 md:grid-cols-4 md:px-8">
        <div><p className="text-lg font-semibold tracking-[0.24em]">VELA</p><p className="mt-3 max-w-xs text-sm text-stone-500">AI-native fashion discovery for considered everyday wardrobes.</p></div>
        <div><p className="text-xs font-semibold uppercase tracking-[0.16em]">Shop</p><p className="mt-3 text-sm text-stone-500">Women · Men · Footwear · Accessories</p></div>
        <div><p className="text-xs font-semibold uppercase tracking-[0.16em]">Customer Care</p><p className="mt-3 text-sm text-stone-500">Returns · Shipping · Contact</p></div>
        <div><p className="text-xs font-semibold uppercase tracking-[0.16em]">Stay Connected</p><p className="mt-3 text-sm text-stone-500">Instagram · Pinterest · Newsletter</p></div>
      </div>
      <div className="border-t border-stone-200 py-5 text-center text-xs text-stone-500">© 2026 Vela. All rights reserved.</div>
    </footer>
  );
}
