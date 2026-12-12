import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ArrowUpRight, Phone, MessageCircle } from "lucide-react";
import { getCategory } from "@/data/categories";
import {
  getAllProducts,
  getProductBySlug,
  getProductsByCategory,
} from "@/data/products";
import { QuoteRequestDialog } from "@/components/site/quote-request-dialog";
import { ProductCard } from "@/components/site/product-card";
import { Button, buttonVariants } from "@/components/ui/button";
import { quoteMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { company } from "@/data/company";
import {
  newProduct,
  newProductSource,
  systemPuraVariants,
} from "@/data/new-product";

export const revalidate = 300;

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ kategoria: p.category, slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ kategoria: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p) return { title: "Produkti" };
  return {
    title: `${p.name} — ${p.sku}`,
    description: p.description,
    openGraph: {
      title: p.name,
      description: p.description,
      images: [p.image],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ kategoria: string; slug: string }>;
}) {
  const { kategoria, slug } = await params;
  const product = await getProductBySlug(slug);
  const cat = getCategory(kategoria);
  if (!product || !cat || product.category !== cat.slug) notFound();

  const productUrl = `${company.siteUrl}/produktet/${cat.slug}/${product.slug}`;
  const products = await getProductsByCategory(cat.slug);
  const variants =
    product.subSeries && product.color
      ? products.filter((p) => p.subSeries === product.subSeries && p.color)
      : [];
  const source =
    product.slug === newProduct.slug ? newProductSource : product.source;
  const isSimilar = (p: NonNullable<typeof product>) =>
    product.subSeries
      ? p.subSeries === product.subSeries
      : p.sku.slice(0, 4) === product.sku.slice(0, 4);
  const related = products
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => Number(isSimilar(b)) - Number(isSimilar(a)))
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    brand: { "@type": "Brand", name: product.brand },
    description: product.description,
    image: `${company.siteUrl}${product.image}`,
    category: cat.name,
    url: productUrl,
  };

  return (
    <>
      <section className="container-page pt-6 pb-12 md:pb-20">
        <nav
          className="mb-7 flex flex-wrap items-center gap-2 text-sm text-slate-600"
          aria-label="Vendndodhja në katalog"
        >
          <Link href="/produktet" className="hover:underline">
            Produktet
          </Link>
          <ChevronRight className="size-3" />
          <Link href={`/produktet/${cat.slug}`} className="hover:underline">
            {cat.name}
          </Link>
          <ChevronRight className="size-3" />
          <span className="font-mono text-xs">{product.sku}</span>
        </nav>
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <div className="relative isolate aspect-[5/4] overflow-hidden rounded-2xl bg-[#f4f4f2] md:aspect-square">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain p-[10%] mix-blend-multiply"
            />
          </div>
          <div>
            <div className="mb-4 flex items-center gap-3 text-sm">
              <span className="font-semibold">{product.brand}</span>
              <span className="border-l pl-3 font-mono text-slate-600">
                {product.sku}
              </span>
            </div>
            <h1 className="font-heading text-3xl text-balance leading-[1.1] font-bold tracking-[-0.04em] lg:text-5xl">
              {product.name}
            </h1>
            <p className="mt-5 leading-relaxed text-slate-600">
              {product.description}
            </p>
            {source && (
              <a
                href={source}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4"
              >
                Specifikat në Gewiss <ArrowUpRight className="size-4" />
              </a>
            )}
            {variants.length > 1 && (
              <div className="mt-6">
                <h2 className="font-semibold">
                  Ngjyra · {product.color?.name}
                </h2>
                <div className="mt-2 flex flex-wrap">
                  {variants.map((v) => (
                    <Link
                      key={v.slug}
                      href={`/produktet/${v.category}/${v.slug}`}
                      aria-current={
                        v.slug === product.slug ? "page" : undefined
                      }
                      aria-label={v.color?.name}
                      title={v.color?.name}
                      className="group grid size-11 place-items-center"
                    >
                      <span
                        style={{ backgroundColor: v.color?.hex }}
                        className="size-7 rounded-full border border-black/15 outline-offset-4 group-hover:outline group-aria-[current=page]:outline-2"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {product.slug === newProduct.slug && (
              <div className="mt-6">
                <h2 className="font-semibold">
                  Kërko ofertë sipas numrit të moduleve
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Në foto është modeli me 3 module.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {systemPuraVariants.map((v) => (
                    <QuoteRequestDialog
                      key={v.sku}
                      productName={`Pllakë System Pura — ${v.modules} module, e bardhë me shkëlqim`}
                      productSku={v.sku}
                      trigger={
                        <Button variant="outline" className="h-10">
                          {v.modules} module
                        </Button>
                      }
                    />
                  ))}
                </div>
              </div>
            )}
            <div className="mt-7 border-t pt-6">
              <p className="text-sm text-slate-600">
                Çmimi sipas kërkesës · Përgjigje brenda 24 orëve
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <QuoteRequestDialog
                  key={product.sku}
                  productName={product.name}
                  productSku={product.sku}
                  productUrl={productUrl}
                  trigger={
                    <Button
                      variant="brand"
                      className="h-12 cursor-pointer text-base"
                    >
                      Kërko ofertë
                    </Button>
                  }
                />
                <a
                  href={buildWhatsAppLink(
                    quoteMessage(product.name, product.sku),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "h-12 gap-2 text-base",
                  )}
                >
                  <MessageCircle className="size-5 text-emerald-700" /> WhatsApp
                </a>
              </div>
              <a
                href={`tel:${company.phone}`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium hover:underline"
              >
                <Phone className="size-4" /> {company.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border">
          <div className="container-page pt-10">
            <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
              <h2 className="font-heading text-2xl md:text-3xl font-bold">
                Produkte të ngjashme
              </h2>
              <Link
                href={`/produktet/${cat.slug}`}
                className="text-sm font-medium text-brand hover:underline inline-flex items-center gap-1"
              >
                Të gjitha në {cat.name}
                <ChevronRight className="size-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
