import catalogJson from "./catalog.json";
import type { Product } from "@/types/product";

export const catalog = catalogJson as Product[];
