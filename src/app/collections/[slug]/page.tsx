import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BagDrawer } from "@/components/drawers/BagDrawer";
import { catalog } from "@/data/catalog";
import { ProductGrid } from "@/components/discovery/ProductGrid";

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = slug.replaceAll("-", " ");
  const collectionAliases: Record<string, string> = {
    denim: "jeans",
  };
  const collectionSlug = collectionAliases[slug] ?? slug;
  const products = catalog.filter((product) => product.collectionUrl === `/collections/${collectionSlug}`);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1440px] px-4 py-12 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">Collection</p>
        <h1 className="mt-2 text-4xl font-medium capitalize">{title}</h1>
        <div className="mt-8">
          {products.length > 0 ? (
            <ProductGrid initialItems={products} staticOnly />
          ) : (
            <p className="text-sm text-stone-500">No products are available in this collection.</p>
          )}
        </div>
      </main>
      <BagDrawer />
      <Footer />
    </>
  );
}
