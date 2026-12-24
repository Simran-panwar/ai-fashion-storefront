import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BagDrawer } from "@/components/drawers/BagDrawer";
import { catalog } from "@/data/catalog";
import { ProductGrid } from "@/components/discovery/ProductGrid";

const collectionTagBySlug: Record<string, string> = {
  denim: "jeans",
};

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const normalizedSlug = slug.toLowerCase();
  const title = normalizedSlug.replaceAll("-", " ");
  const collectionTag = collectionTagBySlug[normalizedSlug] ?? normalizedSlug;

  const collectionProducts = catalog.filter((product) => {
    const matchesTag = product.tags.some(
      (tag) => tag.toLowerCase() === collectionTag,
    );
    const matchesCollectionUrl =
      product.collectionUrl === `/collections/${normalizedSlug}`;

    return matchesTag || matchesCollectionUrl;
  });

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1440px] px-4 py-12 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">Collection</p>
        <h1 className="mt-2 text-4xl font-medium capitalize">{title}</h1>
        <div className="mt-8">
          {collectionProducts.length > 0 ? (
            <ProductGrid initialItems={collectionProducts} staticOnly />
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
