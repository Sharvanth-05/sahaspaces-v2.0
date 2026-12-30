"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRightIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { urbanist } from "../fonts";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
];

const WHATSAPP_URL = "https://wa.link/zfrbqx";

export default function Header() {
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`${urbanist.className} fixed top-0 left-0 right-0 z-50 bg-transparent transition-all duration-300 ${
        scrolled ? "py-2.5" : "py-4 md:py-5"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left: Minimal Text Wordmark (no logo image) */}
        <Link
          href="#home"
          onClick={() => setActive("#home")}
          className="group flex flex-col leading-[0.9] tracking-[0.14em] text-white select-none"
        >
          <span className="text-sm font-semibold uppercase -mb-0.5 lg:-mb-1 sm:text-base">
            Saha
          </span>
          <span className="text-[11px] font-light uppercase text-white/80 sm:text-xs">
            Spaces
          </span>
        </Link>

        {/* Center: Frosted Glass Pill Nav (Desktop) */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-white/20 bg-white/12 p-1 backdrop-blur-md md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = active === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setActive(item.href)}
                className={`rounded-full px-5 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 ${
                  isActive
                    ? "bg-neutral-950 text-white shadow-sm"
                    : "text-white/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Dark CTA Button (Desktop) */}
        <Link
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group hidden items-center gap-2.5 rounded-lg border border-white/15 bg-neutral-950/90 py-1.5 pr-1.5 pl-4 text-[11px] font-semibold uppercase tracking-widest text-white shadow-lg backdrop-blur-sm transition-all duration-200 hover:bg-neutral-900 md:inline-flex"
        >
          <span>Get in Touch</span>
          <span className="flex size-7 items-center justify-center rounded-md bg-white text-neutral-950 transition-transform duration-200 group-hover:translate-x-0.5">
            <ArrowRightIcon className="size-3.5 stroke-[2.2]" />
          </span>
        </Link>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-neutral-950/85 py-1.5 pr-1.5 pl-3 text-[10px] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-md"
          >
            <span>Contact</span>
            <span className="flex size-5 items-center justify-center rounded bg-white text-neutral-950">
              <ArrowRightIcon className="size-3 stroke-[2.5]" />
            </span>
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex size-8 items-center justify-center rounded-lg border border-white/20 bg-white/12 text-white backdrop-blur-md"
          >
            {mobileOpen ? (
              <XMarkIcon className="size-4.5" />
            ) : (
              <Bars3Icon className="size-4.5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            aria-label="Mobile"
            className="mx-4 mt-2.5 overflow-hidden rounded-2xl border border-white/15 bg-neutral-950/85 p-2 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = active === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActive(item.href);
                      setMobileOpen(false);
                    }}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium tracking-wide transition-colors ${
                      isActive
                        ? "bg-white text-neutral-950"
                        : "text-white/85 hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
