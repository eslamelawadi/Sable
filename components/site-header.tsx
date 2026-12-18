"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import CartButton from "@/components/cart/cart-button";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);
  const frame = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;

    const onScroll = () => {
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 16);
        const delta = y - lastY.current;
        if (Math.abs(delta) > 8) {
          setHidden(delta > 0 && y > 140);
          lastY.current = y;
        }
        frame.current = 0;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  const link = (href: string, label: string) => {
    const active = href === "/shop" ? pathname.startsWith("/shop") || pathname.startsWith("/product") : pathname === href;
    return (
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className="group relative uppercase tracking-[0.18em]"
      >
        {label}
        <span
          aria-hidden="true"
          className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
          }`}
        />
      </Link>
    );
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        hidden ? "pointer-events-none bg-transparent" : "bg-canvas"
      }`}
    >
      <motion.div
        className="relative"
        initial={false}
        animate={{ y: hidden && !reduce ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="mx-auto flex h-14 max-w-[1680px] items-center justify-between px-5 md:h-[72px] md:px-10">
          <Link
            href="/"
            className="text-[13px] font-medium uppercase tracking-[0.36em] transition-opacity duration-300 hover:opacity-60"
            aria-label="Sable — home"
          >
            Sable
          </Link>

          <nav aria-label="Primary" className="flex items-center gap-4 text-[11px] md:gap-9">
            {link("/shop", "Shop")}
            {link("/about", "Studio")}
            <CartButton className="text-[11px]" />
          </nav>
        </div>

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-hairline transition-opacity duration-700 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />
      </motion.div>
    </header>
  );
}
