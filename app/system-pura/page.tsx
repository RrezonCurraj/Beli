import type { Metadata } from "next";
import { NewProductSpotlight } from "@/components/site/new-product-spotlight";
import { QuoteRequestDialog } from "@/components/site/quote-request-dialog";
import { Button } from "@/components/ui/button";
import { newProduct, systemPuraVariants } from "@/data/new-product";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "System Pura — Pllaka Gewiss me 3, 4 dhe 6 module",
  description: "Zbuloni System Pura nga Gewiss: pllaka të bardha me shkëlqim, me 3, 4 dhe 6 module. Shikoni videon dhe kërkoni ofertë nga Ntsh Beli.",
  alternates: { canonical: "/system-pura" },
  openGraph: {
    title: "System Pura — E re nga Gewiss | Ntsh Beli",
    description: "Dizajn i pastër. Pllaka me 3, 4 dhe 6 module. Kërko ofertë.",
    url: `${company.siteUrl}/system-pura`,
    images: [{ url: newProduct.image, width: 1200, height: 1200, alt: newProduct.name }],
  },
};

export default function SystemPuraPage() {
  return (
    <>
      <h1 className="sr-only">System Pura — Pllaka Gewiss me 3, 4 dhe 6 module</h1>
      <NewProductSpotlight product={newProduct} />
      <section className="container-page section-y" aria-labelledby="pura-variants-title">
        <h2 id="pura-variants-title" className="font-heading text-3xl font-bold tracking-tight">Zgjidh variantin për ambientin tënd.</h2>
        <p className="mt-3 text-muted-foreground">E bardhë me shkëlqim · Teknopolimer · Ofertë sipas kërkesës</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {systemPuraVariants.map((variant) => (
            <article key={variant.sku} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-heading text-2xl font-bold">{variant.modules} module</h3>
              <p className="mb-6 mt-2 font-mono text-sm text-muted-foreground">{variant.sku}</p>
              <QuoteRequestDialog
                productName={`Pllakë System Pura — ${variant.modules} module, e bardhë me shkëlqim`}
                productSku={variant.sku}
                productUrl={`${company.siteUrl}/system-pura`}
                trigger={<Button variant="brand" className="w-full">Kërko ofertë</Button>}
              />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
