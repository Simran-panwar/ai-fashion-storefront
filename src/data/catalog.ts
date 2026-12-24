import catalogJson from "./catalog.json";
import type { Product } from "@/types/product";

const categoryVariantPool: Record<Product["category"], string[]> = {
  tops: [
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",
    "https://images.unsplash.com/photo-1598033129183-c4f50c736f10",
    "https://images.unsplash.com/photo-1576566588028-4147f3842f27",
  ],
  bottoms: [
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1",
    "https://images.unsplash.com/photo-1542272604-787c3835535d",
    "https://images.unsplash.com/photo-1506629082955-511b1aa562c8",
  ],
  dresses: [
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
    "https://images.unsplash.com/photo-1566174053879-31528523f8ae",
    "https://images.unsplash.com/photo-1595777457583-95e059d581b8",
  ],
  outerwear: [
    "https://images.unsplash.com/photo-1551028719-00167b16eac5",
    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea",
    "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f",
  ],
  footwear: [
    "https://images.unsplash.com/photo-1549298916-b41d501d3772",
    "https://images.unsplash.com/photo-1543163521-1bf539c55dd2",
    "https://images.unsplash.com/photo-1533867617858-e7b97e060509",
  ],
  accessories: [
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f",
    "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
  ],
};

export const catalog = (catalogJson as Product[]).map((product) => ({
  ...product,
  colorVariants: product.colors.reduce<Record<string, string[]>>((variants, color, index) => {
    const pool = categoryVariantPool[product.category];
    variants[color] = [pool[index % pool.length], pool[(index + 1) % pool.length], pool[(index + 2) % pool.length]];
    return variants;
  }, {}),
})) as Product[];
