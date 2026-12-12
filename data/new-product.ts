import type { Product } from "./products.static";

export const newProduct: Product = {
  slug: "pllake-gwc25103tbn",
  name: "Pllakë System Pura — 3 module, e bardhë me shkëlqim",
  sku: "GWC25103TBN",
  brand: "Gewiss",
  category: "celesa-priza",
  description:
    "Pllakë Gewiss System Pura me 3 module, prej teknopolimeri, në ngjyrë të bardhë me finiturë me shkëlqim. Sipërfaqja plotësisht e rrafshët dhe linjat e pastra përshtaten me ambiente moderne rezidenciale dhe komerciale. Për montim në suportin GWC25803. Standardi EN 60669-1; material pa halogjen sipas EN IEC 63355.",
  image: "/products/system-pura/gwc25103tbn.webp",
  featured: true,
  series: "system",
  subSeries: "system-pura",
  color: { name: "E bardhë me shkëlqim", hex: "#f2f2f2" },
};

export const newProductSource =
  "https://www.gewiss.com/ww/en/products/product.1000000.10000478776.GWC25103TBN";

export const systemPuraVariants = [
  { modules: 3, sku: "GWC25103TBN" },
  { modules: 4, sku: "GWC25104TBN" },
  { modules: 6, sku: "GWC25106TBN" },
] as const;
