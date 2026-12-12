import { Catalog, type CatalogQuery } from "@/components/site/catalog";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/data/categories";

export const revalidate = 300;

export async function generateStaticParams() {
  return categories.map((c) => ({ kategoria: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ kategoria: string }>;
}): Promise<Metadata> {
  const { kategoria } = await params;
  const cat = getCategory(kategoria);
  if (!cat) return { title: "Kategoria" };
  return {
    title: cat.name,
    description: cat.description,
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ kategoria: string }>;
  searchParams: CatalogQuery;
}) {
  const category = getCategory((await params).kategoria);
  if (!category) notFound();
  return <Catalog category={category} query={searchParams} />;
}
