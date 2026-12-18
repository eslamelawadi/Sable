"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { cartCount, useCart } from "@/lib/cart";

export default function CartButton({ className = "" }: { className?: string }) {
  const lines = useCart((state) => state.lines);
  const openCart = useCart((state) => state.openCart);
  const [mounted, setMounted] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => setMounted(true), []);

  const count = mounted ? cartCount(lines) : 0;

  return (
    <button
      type="button"
      onClick={openCart}
      className={`group inline-flex items-center gap-1.5 uppercase tracking-[0.18em] ${className}`}
      aria-label={count > 0 ? `Open cart, ${count} ${count === 1 ? "item" : "items"}` : "Open cart, empty"}
    >
      <span className="relative">
        Cart
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
        />
      </span>
      <motion.span
        key={count}
        initial={reduce ? false : { scale: 1.45, opacity: 0.55 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 420, damping: 22 }}
        className="inline-block tabular-nums"
      >
        ({count})
      </motion.span>
    </button>
  );
}
