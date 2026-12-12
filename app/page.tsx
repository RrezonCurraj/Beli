import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { LinkButton } from "@/components/site/link-button";
import { Hero } from "@/components/site/hero";
import { NewProductSpotlight } from "@/components/site/new-product-spotlight";
import { newProduct } from "@/data/new-product";
import { CategoryCard } from "@/components/site/category-card";
import { ProductCard } from "@/components/site/product-card";
import { ProjectsScroller } from "@/components/site/projects-scroller";
import { categories } from "@/data/categories";
import { getAllProducts } from "@/data/products";
import { projects } from "@/data/projects";
import { company } from "@/data/company";

export const revalidate = 300;

export default async function HomePage() {
  const products = await getAllProducts();
  const featured = categories
    .flatMap(({ slug }) => {
      const pick = products.find(
        (p) => p.category === slug && p.featured && p.sku !== newProduct.sku,
      );
      return pick ? [pick] : [];
    })
    .slice(0, 4);

  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    legalName: company.legalName,
    url: company.siteUrl,
    email: company.email,
    telephone: company.phone,
    description: company.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.city,
      addressCountry: company.address.country,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
      />

      <Hero />

      <section className="container-page pt-9 pb-12 md:pt-11 md:pb-16">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-2xl font-bold tracking-[-0.04em] sm:text-4xl">
            Kategoritë
          </h2>
          <Link
            href="/produktet"
            className="flex items-center gap-2 text-sm font-medium hover:underline"
          >
            {products.length} produkte <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 min-[370px]:grid-cols-3 md:grid-cols-6 lg:gap-4">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      <NewProductSpotlight
        product={products.find((p) => p.sku === newProduct.sku) ?? newProduct}
      />

      {featured.length > 0 && (
        <section className="container-page py-12 md:py-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-heading text-2xl font-bold tracking-[-0.04em] sm:text-4xl">
              Zgjedhje nga katalogu
            </h2>
            <Link
              href="/produktet"
              className="flex items-center gap-2 text-sm font-medium hover:underline"
            >
              Të gjitha produktet <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 lg:gap-6">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      <ProjectsScroller projects={projects} />

      <section className="container-page mt-12 md:mt-20">
        <div className="flex flex-wrap items-center justify-between gap-7 rounded-2xl bg-[#f4f4f1] p-6 sm:p-10 lg:p-14">
          <div>
            <h2 className="font-heading text-3xl font-bold tracking-[-0.04em] lg:text-4xl">
              Keni një listë materialesh?
            </h2>
            <p className="mt-3 max-w-lg leading-relaxed text-slate-600">
              Na dërgoni kodet dhe sasitë. Do t’ju përgjigjemi me ofertë brenda
              24 orëve.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`tel:${company.phone}`}
              className="flex items-center gap-2 font-medium hover:underline"
            >
              <Phone className="size-4" /> {company.phone}
            </a>
            <LinkButton
              href="/kontakt"
              className="h-12 gap-3 bg-[#fa892a] px-5 font-semibold text-[#201e1b] [a]:hover:bg-orange-300"
            >
              Kërko ofertë <ArrowRight />
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
