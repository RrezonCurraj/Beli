"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProductColor } from "@/data/products";

type Finish = ProductColor & { image: string; href: string };

export function IceTouchPreview({ finishes }: { finishes: Finish[] }) {
  const [selectedHref, setSelectedHref] = useState<string>();
  const selected =
    finishes.find((finish) => finish.href === selectedHref) ??
    finishes.find((finish) => finish.name === "E zezë") ??
    finishes[0];

  return (
    <div className="flex flex-col items-center md:translate-y-5">
      <Link
        href={selected.href}
        className="group flex w-full flex-col items-center gap-6 lg:gap-8"
      >
        {/* Crop the white margins of the square catalogue photos. */}
        <div className="relative aspect-[1.29] w-[46%] max-w-[19rem] overflow-hidden rounded-[2px] shadow-[0_2px_2px_#17120f99,-2px_5px_5px_#35271c55,-12px_22px_24px_-8px_#4635286b] md:w-[69%]">
          {finishes.map((finish) => (
            <Image
              key={finish.href}
              src={finish.image}
              alt=""
              width={1000}
              height={1000}
              loading={selected === finish ? "eager" : "lazy"}
              unoptimized
              className="absolute top-1/2 left-1/2 w-[109%] max-w-none -translate-1/2 motion-safe:transition-opacity motion-safe:duration-300"
              style={{ opacity: selected === finish ? 1 : 0 }}
            />
          ))}
        </div>
        <span className="inline-flex items-center gap-1 font-medium group-hover:underline">
          Gewiss IceTouch
          <span className="sr-only"> – {selected.name}</span>
          <ArrowUpRight className="size-4" />
        </span>
      </Link>
      <div role="group" aria-label="Ngjyra e pllakës" className="flex">
        {finishes.map((finish) => (
          <button
            key={finish.href}
            type="button"
            aria-pressed={selected === finish}
            aria-label={finish.name}
            title={finish.name}
            onClick={() => setSelectedHref(finish.href)}
            className="group grid size-11 cursor-pointer place-items-center rounded-full"
          >
            <span
              className="size-5 rounded-full border border-black/10 shadow-sm outline-offset-4 group-hover:outline group-hover:outline-black/35 group-aria-pressed:outline-2 group-aria-pressed:outline-black"
              style={{ backgroundColor: finish.hex }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
