import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";
import { LinkButton } from "./link-button";
import { QuoteRequestDialog } from "./quote-request-dialog";
import { Button } from "@/components/ui/button";

export function NewProductSpotlight({ product }: { product: Product }) {
  return (
    <section aria-labelledby="new-product-title" className="bg-[#eeede9]">
      <div className="container-page grid items-center gap-5 py-10 md:grid-cols-2 md:gap-14 md:py-12">
        <div className="relative h-48 md:h-72">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width:768px) 400px, 85vw"
            className="object-contain mix-blend-multiply"
          />
        </div>
        <div>
          <h2
            id="new-product-title"
            className="font-heading text-3xl font-bold tracking-[-0.04em] lg:text-5xl"
          >
            Gewiss System Pura
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-slate-600 lg:text-lg">
            Pllaka të rrafshëta me shkëlqim të lehtë. Shihni videon dhe
            krahasoni modelet me 3, 4 dhe 6 module.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6">
            <LinkButton href="/system-pura" className="h-11 px-4">
              Zbulo serinë <ArrowRight />
            </LinkButton>
            <QuoteRequestDialog
              productName={product.name}
              productSku={product.sku}
              trigger={
                <Button variant="link" className="h-11 cursor-pointer px-0">
                  Kërko ofertë
                </Button>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
