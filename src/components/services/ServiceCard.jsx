"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { ArrowUpRightIcon, XMarkIcon } from "@heroicons/react/24/outline";

export default function ServiceCard({ service, index, sizes }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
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
        src={service.src}
        alt={`${service.title} interior service`}
        fill
        sizes={sizes}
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
          {service.title}
        </h3>
        <button
          type="button"
          aria-label={`What is ${service.title}?`}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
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
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 z-20 flex cursor-pointer flex-col justify-between bg-neutral-950/92 p-4 backdrop-blur-md sm:p-6"
          >
            <div className="flex items-start justify-end">
              <button
                type="button"
                aria-label="Close info"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen(false);
                }}
                className="flex size-8 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-neutral-950"
              >
                <XMarkIcon className="size-4 stroke-2" />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="text-lg font-medium leading-tight text-white sm:text-2xl">
                {service.title}
              </h4>
              <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                {service.info}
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
}
