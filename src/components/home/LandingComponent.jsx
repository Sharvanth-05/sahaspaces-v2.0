"use client";

import { urbanist } from "../fonts";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

const WHATSAPP_URL = "https://wa.link/zfrbqx";

export default function LandingComponent() {
  return (
    <section
      id="home"
      className={`${urbanist.className} relative flex h-svh min-h-170 w-full flex-col justify-between overflow-hidden bg-neutral-950`}
    >
      {/* Full-bleed background image locked to stable viewport height (no scroll zoom on mobile) */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <Image
          src="/images/landing-image.png"
          alt="Saha Spaces interior architectural showcase"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_45%]"
        />
      </div>

      {/* Atmospheric vignette & subtle corner darkening for razor-sharp typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.34)_60%,rgba(0,0,0,0.68)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.5)_0%,transparent_26%,transparent_66%,rgba(0,0,0,0.72)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(135deg,rgba(0,0,0,0.36)_0%,transparent_38%,transparent_62%,rgba(0,0,0,0.4)_100%)]"
      />

      {/* Main Content Container */}
      <div className="relative z-20 mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-5 pt-24 pb-6 sm:px-8 sm:pt-28 sm:pb-10 lg:px-10 lg:pt-32 lg:pb-12">
        {/* Top Row: Right-aligned micro tagline */}
        <motion.div
          initial={{ y: 20, opacity: 0.85 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: false, amount: "some" }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="flex w-full justify-end"
        >
          <p className="max-w-50 text-right text-[10px] font-medium uppercase leading-[1.55] tracking-[0.16em] text-white/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:max-w-60 sm:text-xs">
            Design that blends function with aesthetic excellence
          </p>
        </motion.div>

        {/* Center: Staggered Editorial Display Title */}
        <div className="my-auto flex w-full flex-col justify-center gap-3 py-4 lg:gap-1">
          {/* Top word — left aligned */}
          <motion.div
            initial={{ x: -30, opacity: 0.85 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start gap-2.5 lg:gap-4"
          >
            <h1 className="text-[clamp(4.4rem,22vw,9.25rem)] font-medium leading-[0.86] tracking-[-0.03em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.55)] select-none">
              Saha
            </h1>
            <p className="max-w-65 text-xs font-normal lg:leading-relaxed text-white/85 drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] sm:max-w-xs sm:text-sm">
              With a strong eye for detail, we craft timeless interior and
              architectural spaces that elevate everyday living.
            </p>
          </motion.div>

          {/* Bottom word — offset right */}
          <motion.div
            initial={{ x: 30, opacity: 0.85 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: false, amount: "some" }}
            transition={{
              duration: 1.15,
              delay: 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex w-full justify-end pt-1 lg:pt-0 lg:pr-[6%]"
          >
            <span
              aria-hidden="true"
              className="text-[clamp(4.4rem,22vw,9.25rem)] font-medium leading-[0.86] tracking-[-0.03em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.55)] select-none"
            >
              Spaces
            </span>
          </motion.div>
        </div>

        {/* Bottom Row: Floating Founder Talk Card (inspired by reference) */}
        <motion.div
          initial={{ y: 26, opacity: 0.85 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: false, amount: "some" }}
          transition={{ duration: 1.1, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="flex w-full flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:translate-y-0  -translate-y-6"
        >
          <div className="flex w-full max-w-65 lg:max-w-77.5 items-center gap-3 rounded-xl border border-white/15 bg-neutral-950/60 p-2.5 shadow-2xl backdrop-blur-md sm:w-auto sm:max-w-none sm:gap-3.5 sm:p-3">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-lg border border-white/20 sm:size-16">
              <Image
                src="/images/pp.jpeg"
                alt="Founder Seshu Punna"
                fill
                sizes="64px"
                className="object-cover object-top"
              />
            </div>

            <div className="flex flex-col gap-1.5 pr-1">
              <div className="flex flex-col leading-tight">
                <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-white/65 sm:text-[10px]">
                  Founder &amp; Architect
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-white sm:text-sm">
                  Talk with Seshu P.
                </span>
              </div>

              <Link
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-2 rounded-md bg-white py-1 pr-1 pl-2.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-neutral-950 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Book a Consultation</span>
                <span className="flex size-5 items-center justify-center rounded bg-neutral-950 text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRightIcon className="size-3 stroke-[2.2]" />
                </span>
              </Link>
            </div>
          </div>

          {/* Subtle scroll cue (desktop) */}
          <Link
            href="#about"
            className="hidden items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-white/75 transition-colors hover:text-white sm:inline-flex"
          >
            <span>Scroll to explore</span>
            <span className="h-px w-8 bg-white/50" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
