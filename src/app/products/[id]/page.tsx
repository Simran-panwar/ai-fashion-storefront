import { notFound } from "next/navigation";
import { catalog } from "@/data/catalog";
import { ProductDetails } from "@/components/discovery/ProductDetails";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = catalog.find((item) => item.id === id);
  if (!product) notFound();
  return <ProductDetails product={product} />;
}
