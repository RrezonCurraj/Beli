import { Catalog, type CatalogQuery } from "@/components/site/catalog";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { series, getSeries } from "@/data/series";

export const revalidate = 300;

export async function generateStaticParams() {
  return series.map((s) => ({ seria: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ seria: string }>;
}): Promise<Metadata> {
  const { seria } = await params;
  const s = getSeries(seria);
  if (!s) return { title: "Seria" };
  return {
    title: `${s.name} — Çelësa & Priza Gewiss`,
    description: s.description,
  };
}

export default async function SeriesPage({
  params,
  searchParams,
}: {
  params: Promise<{ seria: string }>;
  searchParams: CatalogQuery;
}) {
  const collection = getSeries((await params).seria);
  if (!collection) notFound();
  return <Catalog collection={collection} query={searchParams} />;
}
