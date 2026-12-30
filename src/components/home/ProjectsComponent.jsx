"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { TbLocation } from "react-icons/tb";
import projects from "@/data/projects";
import { urbanist } from "../fonts";

export default function ProjectsComponent() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
    dragFree: false,
  });

  const [current, setCurrent] = useState(1);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const updateState = useCallback(() => {
    if (!emblaApi) return;
    const index = emblaApi.selectedScrollSnap();
    setSelectedIndex(index);
    setCurrent((index % projects.length) + 1);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", updateState);
    emblaApi.on("reInit", updateState);

    return () => {
      emblaApi.off("select", updateState);
      emblaApi.off("reInit", updateState);
    };
  }, [emblaApi, updateState]);

  const getRelativePosition = (index) => {
    const total = projects.length;
    let position = index - (selectedIndex % total);

    if (position > total / 2) position -= total;
    if (position < -total / 2) position += total;

    return position;
  };

  const progress = (current / projects.length) * 100;

  return (
    <div
      className={`${urbanist.className} relative w-full overflow-x-clip bg-neutral-950 py-16 text-white sm:py-24 lg:py-28`}
    >
      {/* Subtle warm ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-full max-w-5xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/[0.04] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Top editorial rule */}
        <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-3.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/50 sm:mb-14 sm:text-xs">
          <span>03 / Projects</span>
          <span>Selected Works</span>
        </div>

        {/* Heading & CTA Row */}
        <div className="mb-10 grid grid-cols-1 gap-5 lg:mb-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <motion.div
            initial={{ y: 28, opacity: 0.85 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              Projects{" "}
              <span className="text-white/40">we have done</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ y: 28, opacity: 0.85 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 1.05, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-4 lg:col-span-5 lg:items-end lg:text-right"
          >
            <p className="max-w-md text-xs leading-relaxed text-white/65 sm:text-sm">
              Residences, hospitality spaces, and commercial interiors brought
              to life across Hyderabad and Telangana.
            </p>
            <Link
              href="/projects"
              className="group inline-flex w-fit items-center gap-2.5 rounded-lg border border-white/15 bg-white py-1.5 pr-1.5 pl-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-950 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>View All Projects</span>
              <span className="flex size-7 items-center justify-center rounded-md bg-neutral-950 text-white transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRightIcon className="size-3.5 stroke-[2.2]" />
              </span>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Full-bleed 3D Perspective Embla Carousel */}
      <div
        ref={emblaRef}
        className="relative w-full overflow-hidden py-6 touch-pan-y select-none sm:py-10"
      >
        <div className="flex items-center">
          {projects.map((project, index) => {
            const position = getRelativePosition(index);
            const isCenter = position === 0;
            const isSide = Math.abs(position) === 1;

            return (
              <div
                key={project.id}
                className="flex-[0_0_76%] px-1.5 perspective-distant sm:flex-[0_0_52%] md:flex-[0_0_34%] md:px-2 lg:flex-[0_0_27%] xl:flex-[0_0_24%]"
              >
                <motion.div
                  onClick={() => emblaApi?.scrollTo(index)}
                  animate={{
                    scale: isCenter ? 1 : isSide ? 0.84 : 0.72,
                    rotateY: isCenter ? 0 : position < 0 ? 24 : -24,
                    x: isCenter ? 0 : position < 0 ? 14 : -14,
                    opacity: isCenter ? 1 : isSide ? 0.62 : 0.2,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 240,
                    damping: 26,
                    mass: 0.8,
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className={`group relative mx-auto aspect-[3/4] w-full max-w-[300px] cursor-pointer overflow-hidden rounded-3xl bg-neutral-900 shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-colors duration-300 ${
                    isCenter
                      ? "border border-neutral-400/50"
                      : "border border-white/10"
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 76vw, (max-width: 768px) 52vw, (max-width: 1024px) 34vw, 27vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Subtle top/bottom vignette for crisp text */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,10,10,0.5)_0%,transparent_28%,rgba(10,10,10,0.18)_55%,rgba(10,10,10,0.92)_100%)]"
                  />

                  {/* Top Row: Category pill + index */}
                  <div className="absolute top-3.5 right-3.5 left-3.5 z-10 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-neutral-950/60 px-3 py-1 text-[10px] font-medium capitalize tracking-wide text-white/90 backdrop-blur-md">
                      {project.category.toLowerCase()}
                    </span>
                    <span className="rounded-full border border-white/10 bg-neutral-950/50 px-2 py-0.5 text-[10px] font-medium tracking-[0.14em] text-white/65 backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Bottom Info: Larger Title (left) & Location (right) */}
                  <div className="absolute right-0 bottom-0 left-0 z-10 flex items-end justify-between gap-3 p-4 text-left sm:p-5">
                    <h3 className="text-2xl font-medium leading-[1.05] tracking-[-0.02em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] sm:text-3xl">
                      {project.title}
                    </h3>
                    <span className="inline-flex shrink-0 items-center gap-1 pb-0.5 text-right text-[11px] font-medium text-amber-300/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
                      <TbLocation className="size-3.5 shrink-0" />
                      <span>{project.location}</span>
                    </span>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel Controls Bar */}
      <motion.div
        initial={{ y: 24, opacity: 0.85 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: false, amount: "some" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto mt-2 flex w-full max-w-7xl flex-col items-center gap-3 px-4 sm:px-8 lg:px-10"
      >
        <div className="flex w-full max-w-sm items-center justify-between gap-4 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 backdrop-blur-md">
          {/* Index Readout */}
          <div className="flex items-baseline gap-1 text-sm font-medium tabular-nums">
            <span className="text-white">
              {String(current).padStart(2, "0")}
            </span>
            <span className="text-white/35">/</span>
            <span className="text-white/45">
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-amber-400"
              animate={{ width: `${progress}%` }}
              transition={{ type: "spring", stiffness: 90, damping: 20 }}
            />
          </div>

          {/* Prev / Next Buttons */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => emblaApi?.scrollPrev()}
              className="flex size-9 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-200 hover:bg-white hover:text-neutral-950 active:scale-90"
            >
              <ArrowLeftIcon className="size-4 stroke-2" />
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => emblaApi?.scrollNext()}
              className="flex size-9 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-200 hover:bg-white hover:text-neutral-950 active:scale-90"
            >
              <ArrowRightIcon className="size-4 stroke-2" />
            </button>
          </div>
        </div>

        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/35 md:hidden">
          Swipe to explore
        </p>
      </motion.div>
    </div>
  );
}
