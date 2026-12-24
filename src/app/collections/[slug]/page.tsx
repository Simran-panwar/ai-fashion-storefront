import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BagDrawer } from "@/components/drawers/BagDrawer";
import { catalog } from "@/data/catalog";
import { ProductGrid } from "@/components/discovery/ProductGrid";

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = slug.replaceAll("-", " ");

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1440px] px-4 py-12 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">Collection</p>
        <h1 className="mt-2 text-4xl font-medium capitalize">{title}</h1>
        <div className="mt-8">
          <ProductGrid initialItems={catalog.slice(0, 12)} />
        </div>
      </main>
      <BagDrawer />
      <Footer />
    </>
  );
}
