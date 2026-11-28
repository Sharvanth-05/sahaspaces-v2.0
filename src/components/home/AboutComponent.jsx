"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { bbhBoggle, elmSans, googleSans, momo, stackSansText } from "../fonts";
import Link from "next/link";

export default function AboutComponent() {
  return (
    <motion.div className="flex flex-col items-center mt-30 md:mt-0 w-full">
      <motion.div className="w-dvw py-2 bg-gray-100/50 text-center md:w-[99%] mask-[linear-gradient(to_right,transparent,black_35%,black_65%,transparent)]">
        <motion.h1
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
          viewport={{ once: true }}
          className={`${bbhBoggle.className}  text-gray-700 text-center font-bold text-4xl md:text-6xl`}
        >
          About Us
        </motion.h1>
        <motion.p
          className={`${momo.className} text-gray-600 -mt-1 text-sm md:text-xl`}
        >
          A Little Bit
        </motion.p>
      </motion.div>
      <motion.div className="flex md:flex-row md:gap-0 gap-10 flex-col justify-center md:justify-evenly items-center p-10 w-full flex-1">
        {/*Founder*/}
        <motion.div className="flex flex-col gap-2  items-center">
          {/*Image*/}
          <motion.div className="relative flex border-2 bg-black border-white rounded-xl size-75 overflow-hidden flex-col">
            <Image
              className="object-cover mask-b-from-50% "
              src={"/images/pp.jpeg"}
              alt="Founder Seshu Photo"
              fill
            />
            <motion.h1
              className={`${momo.className} absolute bottom-0 rounded-b-sm w-full text-center p-1 left-1/2 text-white -translate-x-1/2 bg-transparent text-lg backdrop-blur-xs`}
            >
              Founder
            </motion.h1>
          </motion.div>

          <motion.div className="flex flex-col items-center">
            <motion.h1
              className={`${bbhBoggle.className} text-3xl md:text-6xl text-center text-neutral-700`}
            >
              Seshu Punna
            </motion.h1>
            <motion.p
              className={`${momo.className} -mt-2 md:text-xl text-amber-700`}
            >
              Architect
            </motion.p>
          </motion.div>
        </motion.div>

        <motion.div
          className={`${momo.className} text-neutral-500 flex flex-col gap-8  text-center font-bold text-xs`}
        >
          {/*Grid*/}
          <motion.div className="grid grid-cols-2 gap-2 md:gap-4 px-5 md:w-fit w-dvw">
            <motion.div className="relative md:min-h-32 flex md:w-75 items-center justify-between border border-gray-100/85 rounded-xl overflow-hidden bg-linear-to-b from-white via-white to-gray-50 p-2 md:px-4">
              <motion.div className="relative z-10 text-gray-700">
                <motion.div
                  className={` ${bbhBoggle.className} text-2xl -mb-2 md:text-6xl`}
                >
                  15
                </motion.div>
                <motion.h1 className={`${momo.className} text-shadow-neutral-800 text-shadow-xs text-sm md:text-2xl`}>
                  Clients
                </motion.h1>
              </motion.div>

              <Image
                src="/icons/clients.png"
                alt=""
                width={250}
                height={250}
                className="pointer-events-none absolute -right-7 -bottom-7 md:-right-15 md:-bottom-12 z-0 h-[110%] md:h-[140%] w-auto object-contain"
              />
            </motion.div>

            <motion.div className="relative min-h-20 flex md:w-75 items-center justify-between border border-amber-100/50 rounded-xl overflow-hidden bg-linear-to-b from-white via-white to-amber-50 p-2 md:px-6">
              <motion.div className="relative z-10 text-gray-700">
                <motion.div
                  className={` ${bbhBoggle.className}  text-2xl -mb-2 md:text-6xl`}
                >
                  15
                </motion.div>
                <motion.h1 className={`${momo.className} text-shadow-neutral-800 text-shadow-xs text-sm md:text-2xl`}>
                  Projects
                </motion.h1>
              </motion.div>

              <Image
                src="/icons/projects.png"
                alt=""
                width={250}
                height={250}
                className="pointer-events-none absolute -right-14 -bottom-10 md:-right-22 md:-bottom-19 z-0 h-[130%] md:h-[140%] w-auto object-contain"
              />
            </motion.div>

            <motion.div className="relative flex md:w-75 items-center justify-between border border-purple-100/50 rounded-xl overflow-hidden bg-linear-to-b from-white via-white to-purple-50 p-2 md:px-4">
              <motion.div className="relative z-10 text-gray-700">
                <motion.div
                  className={` ${bbhBoggle.className} text-2xl  -mb-2 md:text-6xl`}
                >
                  3
                </motion.div>
                <motion.h1 className={`${momo.className} text-shadow-neutral-800 text-shadow-xs text-sm md:text-2xl`}>
                  Categories
                </motion.h1>
              </motion.div>

              <Image
                src="/icons/categories.png"
                alt=""
                width={250}
                height={250}
                className="pointer-events-none absolute -right-10 -bottom-7 md:-right-18 md:-bottom-14 z-0 h-[110%] md:h-[130%] w-auto object-contain"
              />
            </motion.div>

            <motion.div className="relative min-h-20 md:min-h-32 flex sm:w-75 items-center justify-between border border-cyan-100/50 rounded-xl overflow-hidden bg-linear-to-b from-white via-white to-cyan-50 p-2 md:px-5">
              <motion.div className="relative z-10 text-gray-700">
                <motion.div
                  className={` ${bbhBoggle.className} text-2xl  -mb-2 md:text-6xl`}
                >
                  11
                </motion.div>
                <motion.h1 className={`${momo.className} text-shadow-neutral-800 text-shadow-xs text-sm md:text-2xl`}>
                  Services
                </motion.h1>
              </motion.div>

              <Image
                src="/icons/service.png"
                alt=""
                width={250}
                height={250}
                className="pointer-events-none absolute -right-12 -bottom-8 md:-right-18 md:-bottom-14 z-0 h-[120%] md:h-[140%] w-auto object-contain"
              />
            </motion.div>
          </motion.div>

          <motion.div className={`flex w-full gap-5 justify-center md:text-sm`}>
            <motion.p>
              Design.
            </motion.p>
            <motion.p>
              Quality.
            </motion.p>
            <motion.p>
              Assurance.
            </motion.p>
            <motion.p>
              Trust.
            </motion.p>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
