"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { urbanist } from "../fonts";

const WHATSAPP_URL = "https://wa.link/zfrbqx";

const STATS = [
  {
    id: "01",
    value: "15+",
    label: "Clients",
    sub: "Trusted homes & brands",
    icon: "/icons/clients.png",
  },
  {
    id: "02",
    value: "15+",
    label: "Projects",
    sub: "Delivered end-to-end",
    icon: "/icons/projects.png",
  },
  {
    id: "03",
    value: "03",
    label: "Categories",
    sub: "Residential to commercial",
    icon: "/icons/categories.png",
  },
  {
    id: "04",
    value: "11",
    label: "Services",
    sub: "Complete interior craft",
    icon: "/icons/service.png",
  },
];

const PILLARS = ["Design", "Quality", "Assurance", "Trust"];

export default function AboutComponent() {
  return (
    <div
      className={`${urbanist.className} relative w-full bg-neutral-950 py-20 text-white sm:py-24 lg:py-32`}
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-96 w-full max-w-4xl -translate-x-1/2 rounded-full bg-amber-500/4 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top editorial rule */}
        <div className="mb-12 flex items-center justify-between border-b border-white/10 pb-4 text-[10px] font-medium uppercase tracking-[0.18em] text-white/50 sm:mb-16 sm:text-xs">
          <span>01 / About Us</span>
          <span>Interior Architecture Studio</span>
        </div>

        {/* Heading & Intro Row */}
        <div className="mb-12 grid grid-cols-1 gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end lg:gap-10">
          <motion.div
            initial={{ y: 28, opacity: 0.85 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              Excellence in architecture
              <br className="hidden sm:block" />{" "}
              <span className="text-white/45">&amp; interior design</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ y: 28, opacity: 0.85 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 1.05, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <p className="text-sm leading-relaxed text-white/70 sm:text-base">
              We transform ideas into inspiring residential and commercial
              interiors — balancing thoughtful details, material harmony, and
              timeless craftsmanship from concept to completion.
            </p>
            <Link
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-2.5 rounded-lg border border-white/15 bg-white py-1.5 pr-1.5 pl-4 text-[11px] font-semibold uppercase tracking-widest text-neutral-950 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Work With Us</span>
              <span className="flex size-7 items-center justify-center rounded-md bg-neutral-950 text-white transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRightIcon className="size-3.5 stroke-[2.2]" />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Main Content Grid: Founder Portrait + Stats & Mission */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Founder Portrait Card */}
          <motion.div
            initial={{ y: 32, scale: 0.98, opacity: 0.85 }}
            whileInView={{ y: 0, scale: 1, opacity: 1 }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 sm:aspect-[3/4] lg:aspect-auto lg:h-full lg:min-h-115">
              <Image
                src="/images/pp.jpeg"
                alt="Founder Seshu Punna"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              {/* Stronger edge & top/bottom vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(10,10,10,0.45)_68%,rgba(10,10,10,0.85)_100%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,10,10,0.62)_0%,transparent_28%,rgba(10,10,10,0.3)_60%,rgba(10,10,10,0.94)_100%)]"
              />

              {/* Top-left: Subtext */}
              <p className="absolute top-5 left-5 z-10 max-w-[75%] text-xs leading-relaxed text-white/80 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] sm:top-7 sm:left-7 sm:max-w-[70%] sm:text-sm">
                Leading Saha Spaces with a vision for honest materials,
                purposeful layouts, and enduring beauty.
              </p>

              {/* Bottom row: Name (left) & Role (right) */}
              <div className="absolute right-5 bottom-5 left-5 z-10 flex items-end justify-between gap-4 sm:right-7 sm:bottom-7 sm:left-7">
                <h3
                  className={`${urbanist.className} mask-b-from-55% text-4xl leading-[0.95] tracking-wide text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:text-5xl`}
                >
                  Seshu Punna
                </h3>
                <span className="shrink-0 text-right text-[10px] font-medium uppercase leading-snug tracking-[0.18em] text-amber-300/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] sm:text-xs">
                  Founder &amp;
                  <br />
                  Architect
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Mission/Vision (side-by-side) + Stats Grid + Pillars */}
          <div className="flex flex-col justify-between gap-6 sm:gap-8 lg:col-span-7">
            {/* Mission & Vision side-by-side */}
            <motion.div
              initial={{ y: 26, opacity: 0.85 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false, amount: "some" }}
              transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 gap-4 border-t border-b border-white/10 py-5 sm:gap-8 sm:py-6"
            >
              <div className="flex flex-col gap-2 pr-2 sm:pr-4">
                <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-amber-300/80">
                  01
                </span>
                <h4 className="text-xl font-normal tracking-[-0.02em] text-white sm:text-3xl">
                  Mission
                </h4>
                <p className="text-[11px] leading-relaxed text-white/60 sm:text-sm">
                  To craft functional, deeply personal spaces that elevate
                  everyday living and stand the test of time.
                </p>
              </div>
              <div className="flex flex-col gap-2 border-l border-white/10 pl-4 sm:pl-6">
                <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/35">
                  02
                </span>
                <h4 className="text-xl font-normal tracking-[-0.02em] text-white/40 sm:text-3xl">
                  Vision
                </h4>
                <p className="text-[11px] leading-relaxed text-white/60 sm:text-sm">
                  To set a calm, refined standard in modern Indian interiors
                  through design integrity and transparent execution.
                </p>
              </div>
            </motion.div>

            {/* 2x2 Compact Editorial Stats Grid */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
              {STATS.map((stat, index) => (
                <motion.div
                  key={stat.id}
                  initial={{ y: 28, scale: 0.97, opacity: 0.85 }}
                  whileInView={{ y: 0, scale: 1, opacity: 1 }}
                  viewport={{ once: false, amount: "some" }}
                  transition={{
                    duration: 0.95,
                    delay: index * 0.09,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative flex min-h-[108px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/3 p-3.5 transition-colors duration-300 hover:border-white/20 hover:bg-white/5 sm:min-h-[132px] sm:p-5"
                >
                  <div className="relative z-10 flex items-start justify-between">
                    <span className="text-[10px] font-medium tracking-[0.18em] text-white/35">
                      {stat.id}
                    </span>
                    <span className="size-1.5 rounded-full bg-amber-400/50 transition-colors duration-300 group-hover:bg-amber-400" />
                  </div>

                  <div className="relative z-10 mt-3 sm:mt-4">
                    <div className="text-3xl font-light leading-none tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs font-medium tracking-wide text-white/90 sm:text-sm">
                      {stat.label}
                    </div>
                    <div className="mt-0.5 text-[10px] text-white/45 sm:text-xs">
                      {stat.sub}
                    </div>
                  </div>

                  {/* Masked background icon anchored to bottom-right */}
                  <Image
                    src={stat.icon}
                    alt=""
                    width={180}
                    height={180}
                    className="pointer-events-none absolute -right-4 -bottom-4 z-0 h-[82%] w-auto object-contain opacity-45 mask-[radial-gradient(circle_at_70%_70%,black_30%,transparent_85%)] transition-opacity duration-300 group-hover:opacity-65 sm:-right-5 sm:-bottom-5 sm:h-[92%]"
                  />
                </motion.div>
              ))}
            </div>

            {/* Core Pillars */}
            <motion.div
              initial={{ y: 18, opacity: 0.8 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false, amount: "some" }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 pt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/50 sm:gap-x-10 sm:text-xs"
            >
              {PILLARS.map((pillar) => (
                <span
                  key={pillar}
                  className="transition-colors hover:text-white"
                >
                  {pillar}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
