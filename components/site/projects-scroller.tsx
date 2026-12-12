"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectsScroller({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft < 2);
      setAtEnd(el.scrollWidth - el.clientWidth - el.scrollLeft < 2);
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: number) {
    const el = track.current;
    if (!el || el.children.length < 2) return;
    const step =
      el.children[1].getBoundingClientRect().left -
      el.children[0].getBoundingClientRect().left;
    el.scrollBy({ left: direction * step });
  }

  return (
    <section
      id="projekte"
      aria-labelledby="projects-heading"
      className="container-page scroll-mt-32"
    >
      <div className="mb-6 flex items-center justify-between gap-3">
        <h2
          id="projects-heading"
          className="font-heading text-2xl font-bold tracking-[-0.04em] sm:text-4xl"
        >
          Projektet tona
        </h2>
        <div className="flex gap-2">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              aria-controls="project-list"
              aria-label={d < 0 ? "Projekti i mëparshëm" : "Projekti tjetër"}
              disabled={d < 0 ? atStart : atEnd}
              onClick={() => move(d)}
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-black/20 hover:bg-surface-2 disabled:cursor-default disabled:opacity-35"
            >
              {d < 0 ? (
                <ArrowLeft className="size-5" />
              ) : (
                <ArrowRight className="size-5" />
              )}
            </button>
          ))}
        </div>
      </div>
      <div
        id="project-list"
        ref={track}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 [scrollbar-width:none] motion-safe:scroll-smooth"
      >
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projektet/${project.slug}`}
            className="group w-[85%] shrink-0 snap-start rounded-xl focus-visible:outline-offset-[-3px] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
          >
            <div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-surface">
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(max-width:640px) 85vw, (max-width:1024px) 48vw, 400px"
                className="object-cover motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-105"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <h3 className="font-heading text-xl font-bold">
                {project.title}
              </h3>
              <ArrowUpRight className="size-5" />
            </div>
            <p className="mt-1 text-sm text-slate-600">
              {project.subtitle} ·{" "}
              {project.status === "perfunduar" ? "Përfunduar" : "Në vazhdim"}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
