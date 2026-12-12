import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Product } from "@/data/products";
import { bestsellerSlugs } from "@/data/products.static";
import { newProduct } from "@/data/new-product";
import { QuoteRequestDialog } from "./quote-request-dialog";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";

export function ProductCard({ product }: { product: Product }) {
  const href = `/produktet/${product.category}/${product.slug}`;
  const badge =
    product.slug === newProduct.slug
      ? "E re"
      : bestsellerSlugs.has(product.slug)
        ? "Bestseller"
        : null;

  return (
    <article className="flex min-w-0 flex-col">
      <Link href={href} className="group flex-1">
        <div className="relative isolate aspect-square overflow-hidden rounded-xl bg-[#f4f4f2]">
          <Image
            src={product.image}
            alt=""
            fill
            sizes="(max-width: 639px) 48vw, (max-width: 1023px) 32vw, 300px"
            className="object-contain p-[12%] mix-blend-multiply motion-safe:transition-transform group-hover:scale-105"
          />
          {badge && (
            <span className="absolute top-2 left-2 rounded-md bg-[#f68a2b] px-2 py-1 text-xs font-semibold text-black">
              {badge}
            </span>
          )}
          <ArrowUpRight className="absolute top-3 right-3 size-5 opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-1 text-xs text-slate-600">
          <span>{product.brand}</span>
          <span className="font-mono">{product.sku}</span>
        </div>
        <h3 className="mt-2 font-heading text-balance text-sm leading-snug font-bold group-hover:underline sm:text-base">
          {product.name}
        </h3>
      </Link>
      <QuoteRequestDialog
        productName={product.name}
        productSku={product.sku}
        productUrl={company.siteUrl + href}
        trigger={
          <Button
            variant="outline"
            className="mt-4 h-10 w-full cursor-pointer justify-between gap-1 px-2 text-xs hover:border-foreground sm:px-4 sm:text-sm"
          >
            Kërko ofertë <Plus />
          </Button>
        }
      />
    </article>
  );
}
