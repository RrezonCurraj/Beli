import Link from "next/link";
import Form from "next/form";
import { ArrowLeft, ArrowRight, ChevronDown, Search, X } from "lucide-react";
import { categories, type Category } from "@/data/categories";
import { getAllProducts } from "@/data/products";
import { series, type Series } from "@/data/series";
import { ProductCard } from "./product-card";
import { cn } from "@/lib/utils";

export type CatalogQuery = Promise<
  Record<string, string | string[] | undefined>
>;

const pageSize = 24;

const ogLines = [
  { slug: "ip40", name: "Kuti IP40" },
  { slug: "ip55", name: "Kuti IP55" },
  { slug: "ip65", name: "Kuti IP65" },
  { slug: "tuba", name: "Tuba dhe aksesorë" },
];

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("×", "x")
    .replace(/\s+/g, "");
}

export async function Catalog({
  category,
  collection,
  query,
}: {
  category?: Category;
  collection?: Series;
  query: CatalogQuery;
}) {
  const params = await query;
  const q = typeof params.q === "string" ? params.q.trim() : "";
  const terms = q.split(/\s+/).map(normalize);
  const isOg = category?.slug === "sistemi-og";
  const lines = isOg ? ogLines : collection?.subSeries;
  const finish = lines?.find((s) => s.slug === params.linja);
  const path = collection
    ? `/seria/${collection.slug}`
    : category
      ? `/produktet/${category.slug}`
      : "/produktet";
  const products = (await getAllProducts()).filter((p) => {
    if (!q) return true;
    const text = normalize(
      [
        p.sku,
        p.name,
        p.brand,
        p.description,
        p.series,
        p.subSeries,
        categories.find((c) => c.slug === p.category)?.name,
      ].join(" "),
    );
    return terms.every((term) => text.includes(term));
  });
  const results = products.filter((p) => {
    if (category && p.category !== category.slug) return false;
    if (collection && p.series !== collection.slug) return false;
    const line = isOg ? (p.ipRating?.toLowerCase() ?? "tuba") : p.subSeries;
    return !finish || line === finish.slug;
  });
  if (isOg) {
    results.sort((a, b) => Number(!!b.ipRating) - Number(!!a.ipRating));
  }
  const pages = Math.ceil(results.length / pageSize);
  const page = Math.max(
    1,
    Math.min(pages, Number.parseInt(String(params.faqja), 10) || 1),
  );
  const start = (page - 1) * pageSize;

  function href(base: string, line?: string, number = 1) {
    const search = new URLSearchParams();
    if (q) search.set("q", q);
    if (line) search.set("linja", line);
    if (number > 1) search.set("faqja", String(number));
    return search.size ? `${base}?${search}` : base;
  }
  const groups = [
    { name: "Të gjitha", url: "/produktet", count: products.length },
    ...categories.map((c) => ({
      name: c.name,
      url: `/produktet/${c.slug}`,
      count: products.filter((p) => p.category === c.slug).length,
    })),
  ];
  const current = collection ? "/produktet/celesa-priza" : path;
  const links = groups.map((g) => (
    <Link
      key={g.url}
      href={href(g.url)}
      aria-current={g.url === current ? "page" : undefined}
      className="flex shrink-0 items-center justify-between gap-2 rounded-lg px-3 py-3 text-sm font-medium hover:bg-surface-2 aria-[current=page]:bg-foreground aria-[current=page]:text-background"
    >
      {g.name}{" "}
      <span className="text-xs tabular-nums opacity-75">{g.count}</span>
    </Link>
  ));
  return (
    <>
      <section className="bg-[#f4f4f1]">
        <div className="container-page flex flex-col gap-6 py-9 md:py-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="font-heading text-4xl font-bold tracking-[-0.045em] md:text-5xl">
              {collection?.name ?? category?.name ?? "Katalogu i produkteve"}
            </h1>
            <p className="mt-3 max-w-xl text-slate-600">
              {collection?.description ??
                category?.description ??
                "Zgjidhni produktet dhe kërkoni ofertë sipas kodit të artikullit."}
            </p>
          </div>
          <Form
            key={q}
            action={path}
            role="search"
            className="flex h-14 items-center rounded-xl border border-black/15 bg-white pl-4 pr-1.5 focus-within:ring-2 focus-within:ring-orange-500 lg:w-[38%] lg:shrink-0"
          >
            {finish && <input type="hidden" name="linja" value={finish.slug} />}
            <input
              type="search"
              defaultValue={q}
              name="q"
              placeholder="Kërko me emër ose kod…"
              aria-label="Kërko me emër ose kod"
              className="min-w-0 flex-1 outline-none"
            />
            <button
              aria-label="Kërko"
              className="grid size-11 cursor-pointer place-items-center rounded-lg bg-[#f68a2b] hover:bg-orange-300"
            >
              <Search className="size-5" />
            </button>
          </Form>
        </div>
      </section>
      <div className="container-page grid grid-cols-1 gap-6 pt-6 lg:grid-cols-[15rem_1fr] lg:gap-10 lg:pt-10">
        <aside className="min-w-0">
          <nav aria-label="Kategoritë" className="lg:sticky lg:top-36">
            <h2 className="mb-5 hidden font-heading text-xl font-bold lg:block">
              Kategoritë
            </h2>
            <div className="hidden flex-col gap-1 lg:flex">{links}</div>
            <details className="group rounded-lg border lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-sm font-medium">
                Kategoritë · {groups.find((g) => g.url === current)?.name}
                <ChevronDown className="size-4 group-open:rotate-180" />
              </summary>
              <div className="p-1">{links}</div>
            </details>
          </nav>
        </aside>
        <section className="min-w-0">
          {current === "/produktet/celesa-priza" && (
            <div className="mb-5 flex flex-wrap gap-2">
              {series.map((s) => (
                <Link
                  key={s.slug}
                  href={href(`/seria/${s.slug}`)}
                  className={cn(
                    "rounded-lg border px-4 py-2.5 font-semibold hover:border-foreground",
                    collection?.slug === s.slug &&
                      "bg-foreground text-background",
                  )}
                >
                  {s.name}
                </Link>
              ))}
            </div>
          )}
          {lines && (
            <div className="mb-6 flex w-full flex-wrap gap-x-5 gap-y-3">
              {[{ slug: "", name: "Të gjitha" }, ...lines].map((line) => (
                <Link
                  key={line.slug}
                  href={href(path, line.slug)}
                  className={cn(
                    "py-1 text-sm underline-offset-8 hover:underline",
                    (finish?.slug ?? "") === line.slug &&
                      "font-semibold underline decoration-brand decoration-2",
                  )}
                >
                  {line.name}
                </Link>
              ))}
            </div>
          )}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
            <p>
              {results.length > 0 &&
                `${start + 1}–${Math.min(start + pageSize, results.length)} nga `}
              {results.length} {results.length === 1 ? "produkt" : "produkte"}
            </p>
            {q && (
              <Link
                href={path}
                className="inline-flex max-w-full items-center gap-2 break-all font-medium hover:underline"
              >
                Pastro kërkimin “{q}” <X className="size-4 shrink-0" />
              </Link>
            )}
          </div>
          {!results.length && (
            <div className="rounded-xl bg-surface p-8">
              <h2 className="text-xl font-semibold">
                Nuk u gjet asnjë produkt.
              </h2>
              <p className="mt-2">
                Provoni një kod tjetër ose{" "}
                <Link href="/produktet" className="underline">
                  shikoni të gjithë katalogun
                </Link>
                .
              </p>
            </div>
          )}
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5">
            {results.slice(start, start + pageSize).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
          {pages > 1 && (
            <nav
              className="mt-10 flex items-center justify-center gap-1 border-t pt-6"
              aria-label="Faqet e katalogut"
            >
              {page > 1 && (
                <Link
                  aria-label="Faqja e mëparshme"
                  className="grid size-10 place-items-center"
                  href={href(path, finish?.slug, page - 1)}
                >
                  <ArrowLeft className="size-4" />
                </Link>
              )}
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <Link
                  key={n}
                  aria-current={page === n ? "page" : undefined}
                  href={href(path, finish?.slug, n)}
                  className={cn(
                    "grid size-10 place-items-center rounded-lg hover:bg-surface-2 aria-[current=page]:bg-foreground aria-[current=page]:text-background",
                    Math.abs(page - n) > 1 && "hidden sm:grid",
                  )}
                >
                  {n}
                </Link>
              ))}
              {page < pages && (
                <Link
                  aria-label="Faqja tjetër"
                  className="grid size-10 place-items-center"
                  href={href(path, finish?.slug, page + 1)}
                >
                  <ArrowRight className="size-4" />
                </Link>
              )}
            </nav>
          )}
        </section>
      </div>
    </>
  );
}
