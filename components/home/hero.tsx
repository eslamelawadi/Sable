"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { imageUrl } from "@/lib/products";

const EASE = [0.22, 1, 0.36, 1] as const;
const IMAGE_SCALE_EASE = [0.16, 1, 0.3, 1] as const;

const HERO_IMAGE = {
  id: "photo-1573545289441-827c028f7a3b",
  alt: "Two models in sand-coloured trench coats standing outside a concrete building",
};

const lines: ReactNode[] = [
  "Fewer things,",
  <>
    made <em className="italic">properly</em>.
  </>,
];

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative">
      <div className="relative h-[62svh] w-full overflow-hidden bg-surface md:h-[88svh]">
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.09 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.9, ease: IMAGE_SCALE_EASE }}
        >
          <Image
            src={imageUrl(HERO_IMAGE.id, 2400)}
            alt={HERO_IMAGE.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[62%_35%]"
          />
        </motion.div>
      </div>

      <div className="relative bg-canvas px-5 pb-1 pt-7 md:absolute md:bottom-0 md:left-0 md:max-w-[36rem] md:p-10 lg:max-w-[40rem] lg:p-12">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Spring 2026 — Collection 01</p>

        <h1 className="mt-4 font-display text-[clamp(2.7rem,6.4vw,5.2rem)] leading-[0.93] tracking-[-0.015em]">
          {lines.map((line, index) => (
            <span key={index} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "115%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.12 + index * 0.09 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="mt-7 flex flex-wrap items-end gap-x-8 gap-y-4"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
        >
          <Link
            href="/shop"
            className="group inline-flex items-center gap-3 border-b border-ink pb-1.5 text-[11px] uppercase tracking-[0.2em]"
          >
            Shop the collection
            <span
              aria-hidden="true"
              className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
          <p className="max-w-[28ch] text-[12px] leading-relaxed text-muted">
            Fifteen pieces in wool, cotton and leather, cut in Portugal and Italy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
