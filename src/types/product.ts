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

export interface AiSignals {
  vibeSummary: string;
  occasion: string[];
  season: string[];
  fitType: FitType;
  complementaryIds: string[];
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  price: number;
  currency: "INR";
  category: ProductCategory;
  images: ProductImages;
  colors: string[];
  tags: string[];
  aiSignals: AiSignals;
}

export interface SearchResult extends Product {
  matchScore: number;
  matchReasons: string[];
}
