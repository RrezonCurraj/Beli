import { Catalog, type CatalogQuery } from "@/components/site/catalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Produktet",
  description:
    "Eksploroni katalogun e produkteve elektrike Gewiss dhe Marlanvil të disponueshme nga Ntsh Beli.",
};

export const revalidate = 300;

export default function ProduktetPage({
  searchParams,
}: {
  searchParams: CatalogQuery;
}) {
  return <Catalog query={searchParams} />;
}
