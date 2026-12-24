import catalogJson from "./catalog.json";
import type { Product } from "@/types/product";

const variantPool = [
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b",
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b",
  "https://images.unsplash.com/photo-1551028719-00167b16eac5",
];

export const catalog = (catalogJson as Product[]).map((product) => ({
  ...product,
  colorVariants: product.colors.reduce<Record<string, string[]>>((variants, color, index) => {
    variants[color] = [
      variantPool[(index + 0) % variantPool.length],
      variantPool[(index + 1) % variantPool.length],
      variantPool[(index + 2) % variantPool.length],
    ];
    return variants;
  }, {}),
})) as Product[];
