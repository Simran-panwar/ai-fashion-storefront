import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BagDrawer } from "@/components/drawers/BagDrawer";

export default function ProfilePage() {
  return (
    <>
      <Header />
      <main className="mx-auto min-h-[60vh] max-w-[1440px] px-4 py-12 md:px-8">
        <h1 className="text-3xl font-medium">Profile</h1>
        <div className="mt-8 max-w-md border border-stone-200 p-6">
          <p className="font-medium">Guest account</p>
          <p className="mt-2 text-sm text-stone-500">Account sign-in is not connected yet. Wishlist and bag use local browser storage.</p>
        </div>
      </main>
      <BagDrawer />
      <Footer />
    </>
  );
}
