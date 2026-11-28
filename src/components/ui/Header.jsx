"use client";
import Image from "next/image";
import React from "react";
import { bbhBoggle, stackSansText, momo } from "../fonts";
import { motion } from "motion/react";
import Link from "next/link";

export default function Header() {
  return (
    <motion.nav className="fixed left-1/2 z-100 flex justify-between md:h-15 h-20  w-full bg-transparent backdrop-blur-xs -translate-x-1/2 items-center  gap-1.5 md:gap-3 px-2 md:px-6">
      <motion.div className="flex items-center md:justify-between">
        <motion.div>
          <Image
            className="h-25 w-25 md:mt-15 md:h-40 md:w-40"
            src="/images/logo.png"
            alt="Logo Image"
            height="500"
            width="500"
          />
        </motion.div>
      </motion.div>
      <motion.div
        className={`${bbhBoggle.className} flex h-full items-center flex-row-reverse md:gap-0.5`}
      >
        <Link href={"https://wa.link/zfrbqx"} className="flex items-center">
          <motion.div>
            <Image
              className="size-9 md:size-12"
              src="/icons/whatsapp_.png"
              alt="Logo Image"
              height="500"
              width="500"
            />
          </motion.div>
        </Link>
        <Link href={"https://wa.link/zfrbqx"} className="flex items-center">
          <motion.div>
            <Image
              className="size-9 md:size-12"
              src="/icons/instagram_.png"
              alt="Logo Image"
              height="500"
              width="500"
            />
          </motion.div>
        </Link>
        <motion.p className={`${momo.className} text-gray-600 text-shadow-black text-shadow-xs mr-2 text-md md:text-xl`}>Contact Us</motion.p>
      </motion.div>
    </motion.nav>
  );
}
