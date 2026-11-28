"use client";
import { motion } from "motion/react";
import services from "@/data/services";
import { bbhBoggle, momo } from "../fonts";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/solid";

export default function ServicesComponent() {
  return (
    <motion.div className="mt-10 w-full gap-5 flex pb-4 flex-col px-4 items-center min-h-dvh text-center">
      {/*heading*/}
      <motion.div className="bg-cyan-50 w-dvw md:w-[99%] py-2 mask-[linear-gradient(to_right,transparent,black_35%,black_65%,transparent)]">
        <motion.h1
          className={`${bbhBoggle.className}  text-cyan-400 backdrop-blur-lg text-center font-bold text-4xl md:text-6xl`}
        >
          Services
        </motion.h1>
        <motion.p
          className={`${momo.className} -mt-1 text-cyan-600 text-sm md:text-xl`}
        >
          We Offer
        </motion.p>
      </motion.div>

      {/*cards*/}
      <motion.div className="grid gap-5 md:gap-10 grid-cols-1 grid-rows-1 md:grid-rows-2 md:grid-cols-3">
        {services.map((service) => (
          <motion.div
            key={service.id}
            className="relative max-w-100 flex border border-neutral-300 rounded-[35] overflow-hidden"
          >
            <motion.div className="relative p-1">
              <Image
                src={service.src}
                alt={service.title + "Image"}
                height={1080}
                width={1920}
                className="rounded-4xl mask-b-from-25%"
              />
              <motion.h1 className="absolute bottom-0 left-1/2 bg-transparent w-full backdrop-blur-sm pt-0.5 -translate-x-1/2 font-bold text-neutral-600 text-2xl">
                {service.title}
              </motion.h1>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/*All Services*/}
      <motion.div className="mt-2 flex justify-center gap-2 p-2 px-4 rounded-2xl text-neutral-100">
        <Link
          href={"/services"}
          className={` font-bold active:scale-95 hover:scale-110 duration-500 transition-all flex items-center gap-2 text-transparent bg-linear-to-br from-cyan-400 via-cyan-500 to-white bg-clip-text text-2xl md:text-5xl`}
        >
          <span className="bg-cyan-50 rounded-full px-1 py-3">
            <ArrowUpRightIcon className="size-5 md:size-7 text-cyan-600" />
          </span>
        </Link>
      </motion.div>
    </motion.div>
  );
}
