const fs = require("fs");
const path = require("path");

const source = path.join(__dirname, "..", "src", "data", "supplier-catalog.tsv");
const target = path.join(__dirname, "..", "src", "data", "catalog.json");
const lines = fs.readFileSync(source, "utf8").trim().split(/\r?\n/);
const headers = lines.shift().split("\t");

const categoryMap = {
  "T-Shirts": "tops",
  Tops: "tops",
  Shirts: "tops",
  Hoodies: "tops",
  Knitwear: "tops",
  "Co-ord Sets": "tops",
  Dresses: "dresses",
  Jumpsuits: "dresses",
  Jackets: "outerwear",
  Coats: "outerwear",
  Blazers: "outerwear",
  Trousers: "bottoms",
  Skirts: "bottoms",
  Jeans: "bottoms",
};

const hexMap = {
  white: "#FFFFFF",
  black: "#111111",
  "sage green": "#9AA58D",
  "floral pink": "#D8A7B1",
  "sky blue": "#A8C7D8",
  "light blue": "#A8C7D8",
  "dark indigo": "#283593",
  beige: "#C8B79A",
  charcoal: "#374151",
  cream: "#F3EFE7",
  ivory: "#EEEAE1",
  "dusty rose": "#C99AA5",
  olive: "#6B7455",
  stone: "#B9AF9F",
  "vintage blue": "#6B7280",
  "washed black": "#222222",
  oatmeal: "#D9CDB7",
  burgundy: "#753047",
  camel: "#C19A6B",
  "navy stripe": "#1F2937",
  "black stripe": "#111111",
  terracotta: "#B86645",
  navy: "#1F2937",
  sage: "#9AA58D",
  lavender: "#B8A9C9",
};

const catalog = lines.map((line) => {
  const values = line.split("\t");
  const row = Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""]));
  const variants = JSON.parse(row.variantColours);
  const sizes = JSON.parse(row.sizes);
  const viewImages = [row.frontImage, row.leftImage, row.rightImage].filter(Boolean);
  const hexVariants = variants.map((variant, index) => ({
    name: variant.colour,
    hex: hexMap[variant.colour.toLowerCase()] ?? "#777777",
    imageUrl: viewImages[index] ?? viewImages[index % viewImages.length] ?? row.primaryImage,
  }));

  return {
    id: row.id,
    sku: row.sku,
    title: row.title,
    description: row.description,
    brand: "VELA",
    price: Number(row.price),
    currency: row.currency,
    category: categoryMap[row.category] ?? "tops",
    images: {
      primary: row.primaryImage,
      hover: row.leftImage || variants[1]?.imageUrl || row.primaryImage,
      blurDataURL: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='16'%3E%3Crect width='100%25' height='100%25' fill='%23e7e5e4'/%3E%3C/svg%3E",
    },
    frontImage: row.frontImage,
    leftImage: row.leftImage,
    rightImage: row.rightImage,
    collectionUrl: row.collectionUrl,
    colors: hexVariants.map((variant) => variant.hex),
    colorOptions: hexVariants,
    sizes,
    tags: [row.category.toLowerCase(), "everyday"],
    aiSignals: {
      vibeSummary: row.description,
      occasion: ["Everyday"],
      season: ["All Season"],
      fitType: "Relaxed",
      complementaryIds: [],
    },
  };
});

fs.writeFileSync(target, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Imported ${catalog.length} products`);
