import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { TbLocation } from "react-icons/tb";
import projects from "@/data/projects";
import { urbanist } from "@/components/fonts";

const WHATSAPP_URL = "https://wa.link/zfrbqx";

export const metadata = {
  title: "All Projects | Saha Spaces",
  description:
    "Browse completed residential and commercial interior design projects by Saha Spaces.",
};

export default function ProjectsPage() {
  return (
    <main
      className={`${urbanist.className} relative min-h-dvh w-full overflow-x-clip bg-neutral-950 pt-28 pb-20 text-white sm:pt-32 sm:pb-24`}
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/2 h-80 w-full max-w-4xl -translate-x-1/2 rounded-full bg-amber-500/[0.05] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Back link */}
        <Link
          href="/#projects"
          className="mb-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-white/60 transition-colors hover:text-white"
        >
          <ArrowLeftIcon className="size-3.5 stroke-2" />
          <span>Back to Home</span>
        </Link>

        {/* Top editorial rule */}
        <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-3.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/50 sm:mb-12 sm:text-xs">
          <span>Portfolio</span>
          <span>{String(projects.length).padStart(2, "0")} Projects</span>
        </div>

        {/* Heading Row */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 lg:flex-row lg:items-end">
          <div>
            <h1 className="text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              All <span className="text-white/40">projects</span>
            </h1>
            <p className="mt-3 max-w-lg text-xs leading-relaxed text-white/65 sm:text-sm">
              Selected residences, restaurants, showrooms, and commercial spaces
              delivered by Saha Spaces.
            </p>
          </div>

          <Link
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-2.5 rounded-lg border border-white/15 bg-white py-1.5 pr-1.5 pl-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-950 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Start Your Project</span>
            <span className="flex size-7 items-center justify-center rounded-md bg-neutral-950 text-white transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRightIcon className="size-3.5 stroke-[2.2]" />
            </span>
          </Link>
        </div>

        {/* 2-col Mobile / 3-col Tablet / 4-col Desktop Cards Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 shadow-xl transition-colors duration-300 hover:border-neutral-400/50"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Subtle top/bottom vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,10,10,0.5)_0%,transparent_28%,rgba(10,10,10,0.18)_55%,rgba(10,10,10,0.92)_100%)]"
              />

              {/* Top Row: Category pill + index */}
              <div className="absolute top-3 right-3 left-3 z-10 flex items-center justify-between gap-2 sm:top-4 sm:right-4 sm:left-4">
                <span className="rounded-full border border-white/15 bg-neutral-950/60 px-2.5 py-0.5 text-[10px] font-medium capitalize tracking-wide text-white/90 backdrop-blur-md">
                  {project.category.toLowerCase()}
                </span>
                <span className="rounded-full border border-white/10 bg-neutral-950/50 px-2 py-0.5 text-[10px] font-medium tracking-[0.14em] text-white/65 backdrop-blur-md">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Bottom Info: Title (left) & Location (right) */}
              <div className="absolute right-0 bottom-0 left-0 z-10 flex flex-col items-start justify-end gap-1.5 p-3.5 text-left sm:flex-row sm:items-end sm:justify-between sm:gap-2 sm:p-5">
                <h2 className="text-lg font-medium leading-[1.08] tracking-[-0.02em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] sm:text-xl">
                  {project.title}
                </h2>
                <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-medium text-amber-300/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] sm:text-[11px]">
                  <TbLocation className="size-3 shrink-0" />
                  <span>{project.location}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
