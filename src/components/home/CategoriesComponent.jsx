"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import categories from "@/data/categories";
import { urbanist } from "../fonts";

const WHATSAPP_URL = "https://wa.link/zfrbqx";

const SIMPLE_INFO = {
  1: "We draw the plan for your home and build it for you.",
  2: "We give you smart ideas for colors, furniture, and look.",
  3: "We watch the workers daily so your home is built right.",
  4: "We design how the outside of your house looks.",
  5: "We make clear maps so builders know where everything goes.",
  6: "You just give us the empty room. We finish everything and hand you the key.",
};

export default function CategoriesComponent() {
  const [openId, setOpenId] = useState(null);

  const toggleInfo = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div
      className={`${urbanist.className} relative w-full overflow-x-clip bg-neutral-950 py-16 text-white sm:py-24 lg:py-28`}
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 h-80 w-80 -translate-y-1/2 rounded-full bg-amber-500/[0.04] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Top editorial rule */}
        <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-3.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/50 sm:mb-14 sm:text-xs">
          <span>04 / Categories</span>
          <span>How We Work</span>
        </div>

        {/* Heading Row */}
        <div className="mb-10 grid grid-cols-1 gap-5 lg:mb-14 lg:grid-cols-12 lg:items-end lg:gap-10">
          <motion.div
            initial={{ y: 28, opacity: 0.85 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              Built around{" "}
              <span className="text-white/40">your vision</span>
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
              Choose full turnkey delivery or engage us for focused consulting,
              drawings, and on-site supervision.
            </p>
            <Link
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-2.5 rounded-lg border border-white/15 bg-white py-1.5 pr-1.5 pl-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-950 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Discuss a Project</span>
              <span className="flex size-7 items-center justify-center rounded-md bg-neutral-950 text-white transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRightIcon className="size-3.5 stroke-[2.2]" />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* 2-col Mobile / 3-col Desktop Visual Showcase Grid (matches ServicesComponent) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5">
          {categories.map((category, index) => {
            const isOpen = openId === category.id;
            const infoText =
              SIMPLE_INFO[category.id] ||
              "We help you plan and build your dream space.";

            return (
              <motion.div
                key={category.id}
                initial={{ y: 30, scale: 0.97, opacity: 0.85 }}
                whileInView={{ y: 0, scale: 1, opacity: 1 }}
                viewport={{ once: false, amount: "some" }}
                transition={{
                  duration: 1.0,
                  delay: (index % 3) * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 transition-colors duration-300 hover:border-white/25 sm:aspect-[4/5]"
              >
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle top/bottom gradient scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,10,10,0.45)_0%,transparent_28%,rgba(10,10,10,0.2)_58%,rgba(10,10,10,0.92)_100%)]"
                />

                {/* Top-left index badge */}
                <span className="absolute top-3 left-3 z-10 rounded-full border border-white/15 bg-neutral-950/55 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.16em] text-white/80 backdrop-blur-md sm:top-4 sm:left-4">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Bottom Title + Info Toggle Arrow Button */}
                <div className="absolute right-0 bottom-0 left-0 z-10 flex items-end justify-between gap-2 p-3.5 sm:p-5">
                  <h3 className="text-base font-medium leading-tight tracking-[-0.01em] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] sm:text-xl lg:text-2xl">
                    {category.title}
                  </h3>
                  <button
                    type="button"
                    aria-label={`What is ${category.title}?`}
                    aria-expanded={isOpen}
                    onClick={() => toggleInfo(category.id)}
                    className="flex size-8 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition-all duration-200 hover:bg-white hover:text-neutral-950 active:scale-90 sm:size-9"
                  >
                    <ArrowUpRightIcon className="size-3.5 stroke-2 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>

                {/* Simple Info Overlay */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      onClick={() => setOpenId(null)}
                      className="absolute inset-0 z-20 flex cursor-pointer flex-col justify-between bg-neutral-950/92 p-4 backdrop-blur-md sm:p-6"
                    >
                      <div className="flex items-start justify-end">
                        <button
                          type="button"
                          aria-label="Close info"
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenId(null);
                          }}
                          className="flex size-8 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-neutral-950"
                        >
                          <XMarkIcon className="size-4 stroke-2" />
                        </button>
                      </div>

                      <div className="flex flex-col gap-2">
                        <h4 className="text-lg font-medium leading-tight text-white sm:text-2xl">
                          {category.title}
                        </h4>
                        <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                          {infoText}
                        </p>
                      </div>

                      <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/40">
                        Tap anywhere to close
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
