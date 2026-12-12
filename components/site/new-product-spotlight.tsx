import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";
import { LinkButton } from "@/components/site/link-button";
import { QuoteRequestDialog } from "@/components/site/quote-request-dialog";
import { Button } from "@/components/ui/button";

export function NewProductSpotlight({ product }: { product: Product }) {
  const href = `/produktet/${product.category}/${product.slug}`;

  return (
    <section aria-labelledby="new-product-title" className="border-b border-border bg-surface">
      <div className="container-page py-12 md:py-20">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-brand/20 bg-card p-6 md:grid-cols-2 md:gap-12 md:p-12">
          <div>
            <span className="inline-flex rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand-foreground">
              E re nga Gewiss
            </span>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">System Pura</p>
            <h2 id="new-product-title" className="mt-3 font-heading text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Linja të pastra.<br />Elegancë në çdo detaj.
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">
              Njihuni me pllakën e re System Pura. Sipërfaqe plotësisht e rrafshët,
              e bardhë me shkëlqim dhe dizajn që harmonizohet me ambientin tuaj.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2 text-xs font-medium">
              {["3, 4 dhe 6 module", "Teknopolimer", "E bardhë me shkëlqim"].map((label) => (
                <li key={label} className="rounded-full border border-border bg-surface px-3 py-1.5">{label}</li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <LinkButton href={href} variant="brand" size="lg">
                Zbulo System Pura <ArrowRight className="size-4" />
              </LinkButton>
              <QuoteRequestDialog
                productName={product.name}
                productSku={product.sku}
                trigger={<Button variant="outline" size="lg">Kërko ofertë</Button>}
              />
            </div>
          </div>
          <div className="relative rounded-2xl border border-border bg-white">
            <Image src={product.image} alt={product.name} width={1200} height={1200}
              sizes="(max-width: 768px) 90vw, 45vw" className="h-auto w-full rounded-2xl" />
            <span className="absolute bottom-5 left-5 font-mono text-xs text-slate-500">3 module · {product.sku}</span>
          </div>
        </div>
        <div className="mt-6 grid items-center gap-8 overflow-hidden rounded-3xl bg-slate-950 p-6 text-white md:grid-cols-2 md:p-12">
          <div className="max-w-md">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">Video · System Pura</p>
            <h3 className="mt-3 font-heading text-3xl font-bold tracking-tight md:text-4xl">
              Shiko System Pura nga afër.
            </h3>
            <p className="mt-4 leading-relaxed text-slate-300">
              Zbulo dizajnin dhe detajet e serisë së re në këtë prezantim të shkurtër.
            </p>
          </div>
          <video
            controls
            playsInline
            preload="none"
            poster="/videos/system-pura-poster.jpg"
            aria-label="Video prezantuese e serisë Gewiss System Pura"
            className="mx-auto aspect-[1206/2146] w-full max-w-[320px] rounded-2xl bg-black"
          >
            <source src="/videos/system-pura.mp4" type="video/mp4" />
            Shfletuesi juaj nuk e mbështet videon. <a href="/videos/system-pura.mp4">Shkarko videon System Pura</a>.
          </video>
        </div>
      </div>
    </section>
  );
}
