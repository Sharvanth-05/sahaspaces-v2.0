"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { FaInstagram, FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import { urbanist } from "../fonts";

const WHATSAPP_URL = "https://wa.link/zfrbqx";
const LINKEDIN_URL = "https://www.linkedin.com/in/sharvanthrapolu/";
const TWITTER_URL = "https://x.com/ChErRyGaMeR012";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Categories", href: "#categories" },
];

export default function Footer() {
  return (
    <footer
      className={`${urbanist.className} relative w-full overflow-x-clip border-t border-white/10 bg-neutral-950 text-white`}
    >
      {/* Subtle warm ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-full max-w-4xl -translate-x-1/2 rounded-full bg-amber-500/[0.04] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 pt-14 pb-8 sm:px-8 sm:pt-20 sm:pb-10 lg:px-10">
        {/* Top CTA Banner */}
        <motion.div
          initial={{ y: 28, opacity: 0.85 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: false, amount: "some" }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-10 sm:flex-row sm:items-end sm:pb-14"
        >
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-amber-300/90 sm:text-xs">
              Start a Conversation
            </span>
            <h2 className="text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl">
              Ready to shape{" "}
              <span className="text-white/40">your space?</span>
            </h2>
          </div>

          <Link
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-2.5 rounded-lg border border-white/15 bg-white py-1.5 pr-1.5 pl-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-950 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Book a Consultation</span>
            <span className="flex size-7 items-center justify-center rounded-md bg-neutral-950 text-white transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRightIcon className="size-3.5 stroke-[2.2]" />
            </span>
          </Link>
        </motion.div>

        {/* Middle Grid */}
        <motion.div
          initial={{ y: 26, opacity: 0.85 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: false, amount: "some" }}
          transition={{ duration: 1.0, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-12 sm:py-12"
        >
          {/* Brand Wordmark */}
          <div className="flex flex-col gap-3 sm:col-span-5">
            <Link
              href="#home"
              className="flex w-fit flex-col leading-[0.9] tracking-[0.14em] text-white select-none"
            >
              <span className="-mb-0.5 text-lg font-semibold uppercase">
                Saha
              </span>
              <span className="text-xs font-light uppercase text-white/75">
                Spaces
              </span>
            </Link>
            <p className="max-w-xs text-xs leading-relaxed text-white/55 sm:text-sm">
              Interior architecture and turnkey design studio crafting warm,
              timeless residential and commercial spaces.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-3 sm:col-span-4">
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/40">
              Explore
            </span>
            <nav className="flex flex-wrap gap-x-5 gap-y-2 sm:flex-col sm:gap-y-2">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit text-sm text-white/70 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Studio Socials */}
          <div className="flex flex-col gap-3 sm:col-span-3 sm:items-end sm:text-right">
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/40">
              Connect
            </span>
            <div className="flex items-center gap-2.5">
              <Link
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all duration-200 hover:border-white/30 hover:bg-white hover:text-neutral-950"
              >
                <FaWhatsapp className="size-4.5" />
              </Link>
              <Link
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all duration-200 hover:border-white/30 hover:bg-white hover:text-neutral-950"
              >
                <FaInstagram className="size-4.5" />
              </Link>
            </div>
            <p className="text-xs text-white/45">
              Hyderabad, Telangana
            </p>
          </div>
        </motion.div>

        {/* Bottom Bar: Copyright & Developer Credit */}
        <motion.div
          initial={{ y: 18, opacity: 0.8 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: false, amount: "some" }}
          transition={{ duration: 0.95, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center"
        >
          <p>&copy; {new Date().getFullYear()} Saha Spaces. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-3">
            <span>
              Designed &amp; developed by{" "}
              <span className="font-medium text-white/85">
                Sharvanth Rapolu
              </span>
            </span>

            <div className="flex items-center gap-2">
              <Link
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sharvanth Rapolu on LinkedIn"
                className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition-all duration-200 hover:border-white/35 hover:bg-white hover:text-neutral-950"
              >
                <FaLinkedinIn className="size-3.5" />
              </Link>
              <Link
                href={TWITTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sharvanth Rapolu on X (Twitter)"
                className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition-all duration-200 hover:border-white/35 hover:bg-white hover:text-neutral-950"
              >
                <FaXTwitter className="size-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
