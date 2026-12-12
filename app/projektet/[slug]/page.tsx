import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { getProjectImages } from "@/lib/project-images";
import { ProjectGallery } from "@/components/site/project-gallery";
import { ProjectsBackLink } from "@/components/site/projects-back-link";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Projekti" };
  return {
    title: `${project.title} — Projekt`,
    description: `Instalim elektrik nga Ntsh Beli — ${project.title}.`,
    openGraph: { title: project.title, images: [project.image] },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const images = getProjectImages(slug);
  const gallery = images.length > 0 ? images : [project.image];
  const finished = project.status === "perfunduar";

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <section className="container-page py-10 md:py-14">
      <ProjectsBackLink className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 transition-colors">
        <ArrowLeft className="size-4" />
        Të gjitha projektet
      </ProjectsBackLink>

      <div className="my-8 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-heading text-4xl font-bold tracking-[-0.045em] md:text-6xl">
          {project.title}
        </h1>
        <div className="flex items-center gap-4 text-sm">
          {project.subtitle}
          <span className="flex items-center gap-2 border-l pl-4">
            <span
              className={`size-2 rounded-full ${finished ? "bg-emerald-600" : "bg-orange-500"}`}
            />
            {finished ? "Përfunduar" : "Në vazhdim"}
          </span>
        </div>
      </div>
      <ProjectGallery images={gallery} title={project.title} />
      <Link
        href={`/projektet/${next.slug}`}
        className="mt-12 flex items-center justify-between gap-4 border-t pt-8 hover:underline"
      >
        <span className="text-slate-600">Projekti tjetër</span>
        <span className="inline-flex items-center gap-3 font-heading text-lg font-bold md:text-3xl">
          {next.title} <ArrowRight />
        </span>
      </Link>
    </section>
  );
}
