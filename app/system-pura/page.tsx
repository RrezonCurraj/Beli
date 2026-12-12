import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { QuoteRequestDialog } from "@/components/site/quote-request-dialog";
import { Button } from "@/components/ui/button";
import { newProduct, systemPuraVariants } from "@/data/new-product";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "System Pura — Pllaka Gewiss me 3, 4 dhe 6 module",
  description:
    "Zbuloni System Pura nga Gewiss: pllaka të bardha me shkëlqim, me 3, 4 dhe 6 module. Shikoni videon dhe kërkoni ofertë nga Ntsh Beli.",
  alternates: { canonical: "/system-pura" },
  openGraph: {
    title: "System Pura — E re nga Gewiss | Ntsh Beli",
    description: "Dizajn i pastër. Pllaka me 3, 4 dhe 6 module. Kërko ofertë.",
    url: `${company.siteUrl}/system-pura`,
    images: [
      {
        url: newProduct.image,
        width: 1200,
        height: 1200,
        alt: newProduct.name,
      },
    ],
  },
};

export default function SystemPuraPage() {
  return (
    <>
      <section className="bg-[#f4f4f1]">
        <div className="container-page grid items-center gap-6 py-10 md:grid-cols-2 md:gap-16 md:py-14">
          <div>
            <h1 className="font-heading text-5xl font-bold tracking-[-0.055em] lg:text-7xl">
              System Pura
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600">
              Pllaka të bardha Gewiss me sipërfaqe të rrafshët dhe shkëlqim të
              lehtë. Zgjidhni modelin sipas numrit të moduleve.
            </p>
            <Link
              href={`/produktet/${newProduct.category}/${newProduct.slug}`}
              className="mt-6 inline-flex items-center gap-2 font-semibold hover:underline"
            >
              Shiko modelin me 3 module <ArrowUpRight className="size-5" />
            </Link>
          </div>
          <Image
            src={newProduct.image}
            width={1000}
            height={1000}
            priority
            alt={newProduct.name}
            className="max-h-96 w-full object-contain mix-blend-multiply"
          />
        </div>
      </section>
      <section className="container-page grid items-center gap-10 pt-12 md:grid-cols-[1fr_2fr] md:gap-16">
        <video
          controls
          playsInline
          preload="none"
          poster="/videos/system-pura-poster.jpg"
          aria-label="Prezantimi i serisë Gewiss System Pura"
          className="order-last mx-auto aspect-[1206/2146] w-full max-w-72 rounded-xl bg-black md:order-first"
        >
          <source src="/videos/system-pura.mp4" type="video/mp4" />
        </video>
        <div>
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Modelet System Pura
          </h2>
          <p className="mt-3 text-slate-600">
            Teknopolimer i bardhë me shkëlqim
          </p>
          <div className="mt-6 divide-y border-y">
            {systemPuraVariants.map((v) => (
              <div
                key={v.sku}
                className="flex flex-wrap items-center justify-between gap-3 py-5"
              >
                <div>
                  <h3 className="font-heading text-xl font-bold">
                    {v.modules} module
                  </h3>
                  <p className="mt-1 font-mono text-sm text-slate-600">
                    {v.sku}
                  </p>
                </div>
                <QuoteRequestDialog
                  productName={`Pllakë System Pura — ${v.modules} module, e bardhë me shkëlqim`}
                  productSku={v.sku}
                  productUrl={`${company.siteUrl}/system-pura`}
                  trigger={<Button className="h-11 px-4">Kërko ofertë</Button>}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
