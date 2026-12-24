export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  desktopImage: string;
  mobileImage: string;
  ctaText: string;
  ctaLink: string;
  textPosition: "left" | "right" | "center";
  overlayOpacity: number;
  isActive: boolean;
  sortOrder: number;
}

export const banners: Banner[] = ([
  {
    id: "BNR-001",
    title: "Everyday Essentials",
    subtitle: "Build your wardrobe with timeless pieces.",
    desktopImage: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&auto=format&fit=crop",
    mobileImage: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&auto=format&fit=crop",
    ctaText: "Shop New Arrivals",
    ctaLink: "/collections/new-arrivals",
    textPosition: "left",
    overlayOpacity: 35,
    isActive: true,
    sortOrder: 1,
  },
  {
    id: "BNR-002",
    title: "The Denim Edit",
    subtitle: "Find your perfect fit, from relaxed to classic.",
    desktopImage: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1920&auto=format&fit=crop",
    mobileImage: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900&auto=format&fit=crop",
    ctaText: "Explore Denim",
    ctaLink: "/collections/denim",
    textPosition: "right",
    overlayOpacity: 30,
    isActive: true,
    sortOrder: 2,
  },
  {
    id: "BNR-003",
    title: "Soft Layers, New Season",
    subtitle: "Cosy textures and effortless everyday style.",
    desktopImage: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=1920&auto=format&fit=crop",
    mobileImage: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=900&auto=format&fit=crop",
    ctaText: "Shop Knitwear",
    ctaLink: "/collections/knitwear",
    textPosition: "left",
    overlayOpacity: 38,
    isActive: true,
    sortOrder: 3,
  },
  {
    id: "BNR-004",
    title: "Workwear, Reimagined",
    subtitle: "Polished staples for wherever the day takes you.",
    desktopImage: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=1920&auto=format&fit=crop",
    mobileImage: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=900&auto=format&fit=crop",
    ctaText: "Discover Workwear",
    ctaLink: "/collections/workwear",
    textPosition: "right",
    overlayOpacity: 32,
    isActive: true,
    sortOrder: 4,
  },
  {
    id: "BNR-005",
    title: "The Weekend Collection",
    subtitle: "Easy outfits made for off-duty moments.",
    desktopImage: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1920&auto=format&fit=crop",
    mobileImage: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&auto=format&fit=crop",
    ctaText: "Shop The Edit",
    ctaLink: "/collections/weekend",
    textPosition: "center",
    overlayOpacity: 28,
    isActive: true,
    sortOrder: 5,
  },
] satisfies Banner[]).filter((banner) => banner.isActive).sort((a, b) => a.sortOrder - b.sortOrder);
