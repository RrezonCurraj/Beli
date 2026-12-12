import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/data/categories";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/produktet/${category.slug}`}
      className="group flex flex-col items-center gap-3 rounded-xl bg-[#f5f5f3] px-1 py-4 text-center hover:bg-orange-50 focus-visible:ring-2 md:py-5"
    >
      <div className="relative aspect-square w-[68%] max-w-24">
        <Image
          src={category.image ?? "/products/placeholder.svg"}
          alt=""
          fill
          sizes="96px"
          className="object-contain mix-blend-multiply motion-safe:transition-transform group-hover:scale-105"
        />
      </div>
      <h3 className="text-[13px] font-bold leading-tight sm:text-base md:text-sm lg:text-base">
        {category.shortName}
      </h3>
    </Link>
  );
}
