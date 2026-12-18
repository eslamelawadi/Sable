"use client";

import { motion, useReducedMotion } from "motion/react";
import ProductCard from "@/components/product-card";
import type { Product } from "@/lib/products";

export default function ProductGrid({
  products,
  className = "",
  priorityFirst = false,
  sizes,
  stagger = 0.07,
}: {
  products: Product[];
  className?: string;
  priorityFirst?: boolean;
  sizes?: string;
  stagger?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-8% 0px -6% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {products.map((product, index) => (
        <motion.div
          key={product.slug}
          variants={{
            hidden: { opacity: 0, y: 26 },
            show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
          }}
        >
          <ProductCard
            product={product}
            priority={priorityFirst && index === 0}
            sizes={sizes}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
