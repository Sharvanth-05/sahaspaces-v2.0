"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { bbhBoggle, googleSans, momo, stackSansHeadline, stackSansText } from "../fonts";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/solid";
import { TbLocationBolt, TbLocation, TbLocationPin, TbLocationX } from "react-icons/tb";
import useEmblaCarousel from "embla-carousel-react";

import { useCallback, useEffect, useState } from "react";
import projects from "@/data/projects";
import { Stack_Sans_Headline } from "next/font/google";

export default function ProjectsComponent() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      skipSnaps: false,
      dragFree: false,
    },
  );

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

    if (position > total / 2) {
      position -= total;
    }

    if (position < -total / 2) {
      position += total;
    }

    return position;
  };

  const progress = (current / projects.length) * 100;

  return (
    <motion.div className="mt-10 w-full gap-5 flex pb-4 flex-col px-4 items-center text-center">
      <motion.div className="bg-amber-50 w-dvw md:w-[99%] py-2 mask-[linear-gradient(to_right,transparent,black_35%,black_65%,transparent)]">
        <motion.h1
          className={`${bbhBoggle.className} text-amber-400 font-bold text-4xl md:text-6xl`}
        >
          Projects
        </motion.h1>

        <motion.p
          className={`${momo.className} -mt-0.5 text-amber-600 text-sm md:text-xl`}
        >
          We Have Done
        </motion.p>
      </motion.div>

      <div
        ref={emblaRef}
        className="overflow-hidden w-full py-8 touch-pan-y select-none"
      >
        <div className="flex items-center">
          {projects.map((project, index) => {
            const position = getRelativePosition(index);
            const isCenter = position === 0;
            const isSide = Math.abs(position) === 1;

            return (
              <div
                key={project.id}
                className="flex-[0_0_72%] sm:flex-[0_0_52%] md:flex-[0_0_34%] lg:flex-[0_0_27%] xl:flex-[0_0_23%] px-1 md:px-2 perspective-distant"
              >
                <motion.div
                  animate={{
                    scale: isCenter ? 1 : isSide ? 0.82 : 0.7,
                    rotateY: isCenter ? 0 : position < 0 ? 28 : -28,
                    x: isCenter ? 0 : position < 0 ? 18 : -18,
                    opacity: isCenter ? 1 : isSide ? 0.7 : 0.15,
                    z: isCenter ? 100 : isSide ? 0 : -100,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 25,
                    mass: 0.8,
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                  className="relative mx-auto w-full max-w-70 aspect-3/4 overflow-hidden rounded-4xl md:rounded-3xl bg-white border border-neutral-200 shadow-xl"
                >
                  <div className="absolute inset-0">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 72vw, (max-width: 768px) 52vw, (max-width: 1024px) 34vw, 27vw"
                      className="object-cover"
                    />

                    <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/75" />
                  </div>

                  <div className="absolute top-3 left-3 right-3 flex justify-start">
                    <motion.p
                      className={`${momo.className} text-white text-shadow-xs text-shadow-black text-[10px] md:text-xs font-semibold bg-neutral-800/90 backdrop-blur-xs rounded-full px-3 py-1 pb-1.5 capitalize`}
                    >
                      {project.category}
                    </motion.p>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 text-left bg-linear-to-b from-transparent via-transparent to-black/75">
                    <motion.h1
                      className={`${googleSans.className} text-white text-2xl font-bold leading-tight drop-shadow-lg`}
                    >
                      {project.title}
                    </motion.h1>

                    <div className="flex flex-wrap gap-1.5">

                      <motion.p
                        className={`${momo.className} bg-transparent backdrop-blur-xs text-amber-500 px-2 py-1 rounded-full text-[8px] md:text-[10px] flex items-center gap-1`}
                      >
                        <TbLocation className="size-3 text-amber-400" />
                        {project.location}
                      </motion.p>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      <motion.div className="flex items-center md:w-1/4 w-full justify-evenly">
        <motion.div className="font-bold md:text-2xl text-amber-500">
          <p>
            {current}/{projects.length}
          </p>
        </motion.div>

        <div className="h-1.5 w-25 rounded-full bg-amber-100 overflow-hidden">
          <motion.div
            className="h-full bg-amber-400"
            animate={{
              width: `${progress}%`,
            }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 20,
            }}
          />
        </div>

        <motion.div className="flex gap-3">
          <motion.button
            type="button"
            aria-label="Previous project"
            onClick={() => emblaApi?.scrollPrev()}
            whileTap={{ scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
          >
            <ArrowLeftIcon className="md:size-8 size-6 text-amber-500 bg-neutral-50 rounded-full p-0.5 hover:cursor-pointer" />
          </motion.button>

          <motion.button
            type="button"
            aria-label="Next project"
            onClick={() => emblaApi?.scrollNext()}
            whileTap={{ scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
          >
            <ArrowRightIcon className="md:size-8 size-6 text-amber-500 bg-neutral-50 rounded-full p-0.5 hover:cursor-pointer" />
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.p
        animate={{ opacity: [0.25, 0.55, 0.25] }}
        transition={{ duration: 2, repeat: Infinity }}
        className={`${momo.className} text-[10px] md:hidden text-amber-500`}
      >
        Swipe to explore
      </motion.p>
    </motion.div>
  );
}