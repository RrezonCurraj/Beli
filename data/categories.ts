export type Category = {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  /** Optional dedicated hero image. Falls back to a product photo. */
  image?: string;
};

export const categories: Category[] = [
  {
    slug: "celesa-priza",
    name: "Çelësa & Priza",
    shortName: "Çelësa & Priza",
    description:
      "Seritë Gewiss Chorus dhe System: çelësa drite, priza Schuko, USB dhe rrjete strukturuese për banesa dhe zyra.",
    image: "/products/qelsadhepriza.webp",
  },
  {
    slug: "industriale",
    name: "Pajisje industriale",
    shortName: "Industriale",
    description: "Spina, priza, shpërndarës dhe ndërprerës rrotullues për ambiente industriale.",
    image: "/products/gewiss/GW64014.jpg",
  },
  {
    slug: "automatika-siguresa",
    name: "Automatika & Siguresa",
    shortName: "Automatika",
    description:
      "Çelësa automatikë, diferencialë, mbrojtës nga mbitensioni dhe siguresa modulare për tabelat elektrike.",
    image: "/products/siguresat/gwd4122.webp",
  },
  {
    slug: "kuti-shperndarese",
    name: "Kuti Shpërndarëse",
    shortName: "Kuti shpërndarëse",
    description:
      "Kuti modulare për montim mbi mur, kuti derivacioni dhe kuti inkaso.",
    image: "/products/gewiss/GW40005.jpg",
  },
  {
    slug: "tabela-ormane",
    name: "Tabela & Ormanë",
    shortName: "Tabela & Ormanë",
    description:
      "Tabela elektrike montimi, ormanë metalikë dhe polyesteri për shpërndarje e komandim në ambiente civile dhe industriale.",
    image: "/products/tabela-ormane/gw46001f.webp",
  },
  {
    slug: "sistemi-og",
    name: "Sistemi OG",
    shortName: "Sistemi OG",
    description:
      "Kuti Gewiss 27 COMBI për montim mbi mur, tuba mbrojtës dhe aksesorë për instalime elektrike.",
    image: "/products/gewiss/GW27041.jpg",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
