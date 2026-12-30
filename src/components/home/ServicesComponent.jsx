"use client";

import { motion } from "motion/react";
import services from "@/data/services";
import { urbanist } from "../fonts";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import ServiceCard from "../services/ServiceCard";

const WHATSAPP_URL = "https://wa.link/zfrbqx";

export default function ServicesComponent() {
  return (
    <div
      className={`${urbanist.className} relative w-full overflow-x-clip bg-neutral-950 py-16 text-white sm:py-24 lg:py-28`}
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 h-80 w-80 rounded-full bg-amber-500/[0.04] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Top editorial rule */}
        <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-3.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/50 sm:mb-14 sm:text-xs">
          <span>02 / Services</span>
          <span>End-to-End Interior Craft</span>
        </div>

        {/* Heading & Intro Row */}
        <div className="mb-10 grid grid-cols-1 gap-5 lg:mb-14 lg:grid-cols-12 lg:items-end lg:gap-10">
          <motion.div
            initial={{ y: 28, opacity: 0.85 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              Services{" "}
              <span className="text-white/40">we offer</span>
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
              From bespoke woodwork and ceilings to finishes, glass, and
              plumbing — every detail executed under one roof.
            </p>
            <Link
              href="/services"
              className="group inline-flex w-fit items-center gap-2.5 rounded-lg border border-white/15 bg-white py-1.5 pr-1.5 pl-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-950 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>All Services</span>
              <span className="flex size-7 items-center justify-center rounded-md bg-neutral-950 text-white transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRightIcon className="size-3.5 stroke-[2.2]" />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* 2-col Mobile / 3-col Desktop Visual Showcase Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              sizes="(max-width: 768px) 50vw, 33vw"
            />
          ))}
        </div>

        {/* Bottom Subtle Consultation Strip */}
        <motion.div
          initial={{ y: 20, opacity: 0.8 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: false, amount: "some" }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 sm:mt-10 sm:flex-row sm:items-center"
        >
          <p className="text-xs text-white/50 sm:text-sm">
            Looking for a custom scope or turnkey execution?
          </p>
          <Link
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-amber-300/90 transition-colors hover:text-amber-200"
          >
            <span>Request a quote</span>
            <ArrowUpRightIcon className="size-3.5 stroke-2" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
