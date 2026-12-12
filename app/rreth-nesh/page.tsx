import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LinkButton } from "@/components/site/link-button";
import { projects } from "@/data/projects";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Rreth nesh",
  description: company.description,
};

export default function RrethNeshPage() {
  const featured = projects.filter((p) =>
    ["cima-construction", "kastrati-comerc", "miri-arkos"].includes(p.slug),
  );
  return (
    <>
      <section className="bg-[#f4f4f1]">
        <div className="container-page grid items-center gap-9 py-10 md:grid-cols-2 md:py-16 lg:gap-20">
          <div>
            <h1 className="font-heading text-4xl font-bold tracking-[-0.05em] sm:text-5xl lg:text-6xl">
              Rreth Ntsh Beli
            </h1>
            <p className="mt-6 text-lg leading-relaxed md:text-xl">
              Prej më shumë se 10 vjetësh projektojmë dhe instalojmë sisteme
              elektrike për banesa, biznese dhe industri në Kosovë.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Në pikën tonë në Suharekë, ndihmojmë elektricistët dhe pronarët të
              zgjedhin pajisjet për objektin e tyre. Ekipi ynë kujdeset për
              instalimin deri në vënien e sistemit në punë.
            </p>
            <LinkButton href="/kontakt" className="mt-7 h-12 gap-4 px-6">
              Na kontaktoni <ArrowRight />
            </LinkButton>
          </div>
          <Link
            href="/projektet/miri-arkos"
            className="group relative aspect-[5/4] overflow-hidden rounded-2xl md:aspect-square lg:aspect-[5/4]"
          >
            <Image
              src="/projektet/miri-arkos/cover.jpg"
              alt="Objekti Miri Arkos"
              fill
              priority
              sizes="(min-width:768px) 48vw, 100vw"
              className="object-cover"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-t from-black/80 to-transparent p-6 pt-14 text-white group-hover:underline">
              Miri Arkos <ArrowUpRight />
            </span>
          </Link>
        </div>
      </section>
      <section className="container-page grid gap-8 py-12 md:grid-cols-2 md:py-20 lg:gap-20">
        <div>
          <h2 className="font-heading text-3xl font-bold tracking-tight">
            Partnerët tanë
          </h2>
          <p className="mt-4 max-w-lg leading-relaxed text-slate-600">
            Si distributor i autorizuar i Gewiss dhe Marlanvil, ofrojmë produkte
            origjinale me garanci nga prodhuesi dhe mbështetje teknike.
          </p>
          <Link
            href="/produktet"
            className="mt-5 inline-flex items-center gap-3 font-medium hover:underline"
          >
            Shfleto katalogun <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 items-center rounded-2xl bg-slate-950 py-10">
          {["Gewiss", "Marlanvil"].map((brand) => (
            <Image
              key={brand}
              src={`/brand/${brand.toLowerCase()}-logo.svg`}
              alt={brand}
              width={200}
              height={80}
              className="mx-auto w-3/5"
            />
          ))}
        </div>
      </section>
      <section className="container-page">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-heading text-3xl font-bold tracking-tight">
            Projektet tona
          </h2>
          <Link
            href="/#projekte"
            className="inline-flex items-center gap-2 hover:underline"
          >
            Të gjitha projektet <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {featured.map((p) => (
            <Link key={p.slug} href={`/projektet/${p.slug}`} className="group">
              <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(min-width:640px) 33vw, 100vw"
                  className="object-cover motion-safe:transition-transform group-hover:scale-105"
                />
              </div>
              <span className="mt-4 flex items-center justify-between font-heading text-lg font-bold">
                {p.title}
                <ArrowUpRight className="size-5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
