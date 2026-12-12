import { cache } from "react";
import { asc } from "drizzle-orm";
import type { SeriesSlug } from "./series";
import type { Brand, Product, ProductColor } from "./products.static";
import { bestsellerSlugs } from "./products.static";
import { gewissProducts } from "./gewiss";
import { newProduct } from "./new-product";
import { getDb, schema } from "../db";

export type { Brand, Product, ProductColor };

type Row = typeof schema.products.$inferSelect;

function toProduct(r: Row): Product {
  return {
    slug: r.slug,
    name: r.name,
    sku: r.sku,
    brand: r.brand as Brand,
    category: r.categorySlug,
    description: r.description,
    image: r.image,
    featured: r.featured || undefined,
    series: (r.seriesSlug ?? undefined) as SeriesSlug | undefined,
    subSeries: r.subSeriesSlug ?? undefined,
    color: (r.color ?? undefined) as ProductColor | undefined,
  };
}

// One query per render, deduped across all helpers via React cache().
const loadAll = cache(async (): Promise<Product[]> => {
  const rows = await getDb()
    .select()
    .from(schema.products)
    .orderBy(asc(schema.products.sort), asc(schema.products.slug));
  // Keep database edits when a bundled product is added to Neon.
  const products = rows.map(toProduct);
  for (const item of [newProduct, ...gewissProducts]) {
    const existing = products.find(
      (p) => p.slug === item.slug || p.sku === item.sku,
    );
    if (!existing) products.push(item);
    else if (existing.sku === item.sku) {
      existing.source = item.source;
      existing.ipRating = item.ipRating;
    }
  }
  const priority = (p: Product) => {
    if (p.slug === newProduct.slug) return 0;
    if (p.featured && p.source) return 1;
    if (bestsellerSlugs.has(p.slug)) return 2;
    return p.featured ? 3 : 4;
  };
  return products.sort((a, b) => priority(a) - priority(b));
});

export async function getAllProducts(): Promise<Product[]> {
  return loadAll();
}

export async function getProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  return (await loadAll()).find((p) => p.slug === slug);
}

export async function getProductsByCategory(
  categorySlug: string,
): Promise<Product[]> {
  return (await loadAll()).filter((p) => p.category === categorySlug);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return (await loadAll()).filter((p) => p.featured);
}

export async function getProductsBySeries(
  seriesSlug: string,
): Promise<Product[]> {
  return (await loadAll()).filter((p) => p.series === seriesSlug);
}

export async function getProductsBySubSeries(
  subSlug: string,
): Promise<Product[]> {
  return (await loadAll()).filter((p) => p.subSeries === subSlug);
}

export async function searchProducts(
  query: string,
  categorySlug?: string,
): Promise<Product[]> {
  const all = await loadAll();
  const pool = categorySlug
    ? all.filter((p) => p.category === categorySlug)
    : all;
  const q = query.trim().toLowerCase();
  if (!q) return pool;
  return pool.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q),
  );
}
