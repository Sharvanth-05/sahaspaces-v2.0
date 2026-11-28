"use client";

import { bbhBoggle, momo } from "../fonts";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { FolderIcon } from "@heroicons/react/24/solid";
import { IoLogoWhatsapp } from "react-icons/io";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: "easeOut" },
  },
};

const imageReveal = {
  hidden: { opacity: 0, y: 100, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1.5, ease: "easeOut" },
  },
};

const pop = {
  hidden: { opacity: 0, scale: 0.75 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 150 },
  },
};

export default function LandingComponent() {
  return (
    <motion.div
      className="hero bg-transparent items-end md:items-start w-full md:min-h-dvh"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.5 }}
    >
      <motion.div className="hero-content justify-between w-full flex-col lg:flex-row">
        <motion.div
          variants={imageReveal}
          className="md:mask-r-from-50% mask-b-from-50% md:min-w-1/2"
        >
          <Image
            src="/images/image1.png"
            alt="Logo Image"
            height="600"
            width="600"
          />
        </motion.div>
        <motion.div className="flex flex-col gap-2 items-center md:justify-center md:min-h-100">
          <motion.div
            variants={fadeUp}
            className="flex font-bold text-5xl md:text-8xl mask-b-from-15%"
          >
            <motion.h1 className={`text-amber-500/85`}>Saha</motion.h1>
            <motion.h1
              className={`text-center flex flex-col font-bold text-neutral-600`}
            >
              Spaces
            </motion.h1>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className={`${momo.className} text-center -mt-3 text-lg md:text-3xl text-neutral-700`}
          >
            <p className="bg-linear-to-br from-neutral-700 via-neutral-400 to-white bg-clip-text text-transparent">
              Welcomes You
            </p>
          </motion.div>
          <motion.div
            variants={pop}
            className={`${bbhBoggle.className} flex gap-3 md:gap-5 mt-5 md:mt-10`}
          >
            <Link
              className="hover:scale-110 active:scale-95 transition-all flex gap-2 items-center text-lg md:text-2xl text-amber-400"
              href={"/projects"}
            >
              <span className="flex items-center justify-center -rotate-45 rounded-full px-4 py-2 bg-amber-100 shadow-sm">
                <FolderIcon className="rotate-45 size-5 md:size-6 text-amber-600" />
              </span>
              Projects
            </Link>

            <Link
              className="hover:scale-110 active:scale-95 transition-all flex gap-2 items-center text-lg md:text-2xl text-green-500"
              href={"/projects"}
            >
              <span className="flex items-center justify-center rounded-full -rotate-45 px-4 py-2 bg-green-100 shadow-sm">
                <IoLogoWhatsapp className="size-5 rotate-45 md:size-6 text-green-600" />
              </span>
              Contact Us
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
