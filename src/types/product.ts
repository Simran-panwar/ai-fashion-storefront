export type ProductCategory =
  | "tops"
  | "bottoms"
  | "dresses"
  | "outerwear"
  | "footwear"
  | "accessories";

export type FitType = "Relaxed" | "Tailored" | "Oversized";

export interface ProductImages {
  primary: string;
  hover: string;
  blurDataURL: string;
}

export interface ColorOption {
  name: string;
  hex: string;
  imageUrl: string;
}

export type ColorVariantImages = Record<string, string[]>;

export interface AiSignals {
  vibeSummary: string;
  occasion: string[];
  season: string[];
  fitType: FitType;
  complementaryIds: string[];
}

export interface Product {
  id: string;
  sku?: string;
  title: string;
  description?: string;
  brand: string;
  price: number;
  currency: "INR";
  category: ProductCategory;
  images: ProductImages;
  frontImage?: string;
  leftImage?: string;
  rightImage?: string;
  collectionUrl?: string;
  colors: string[];
  colorOptions?: ColorOption[];
  sizes?: string[];
  colorVariants?: ColorVariantImages;
  tags: string[];
  aiSignals: AiSignals;
}

export interface SearchResult extends Product {
  matchScore: number;
  matchReasons: string[];
}
