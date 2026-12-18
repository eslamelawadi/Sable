"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import Accordion from "@/components/accordion";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { getCollection, type Product } from "@/lib/products";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProductPurchase({ product }: { product: Product }) {
  const [size, setSize] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);
  const sizeGroupRef = useRef<HTMLDivElement>(null);
  const add = useCart((state) => state.add);
  const openCart = useCart((state) => state.openCart);
  const reduce = useReducedMotion();
  const collection = getCollection(product.collection);

  const handleAdd = () => {
    if (!size) {
      setError(true);
      const first = sizeGroupRef.current?.querySelector<HTMLButtonElement>("button");
      first?.focus();
      return;
    }
    add({
      slug: product.slug,
      name: product.name,
      price: product.price,
      size,
      colour: product.colour,
      imageId: product.images[0].id,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
    window.setTimeout(() => openCart(), 240);
  };

  return (
    <div>
      {collection ? (
        <Link
          href={`/shop?collection=${collection.id}`}
          className="eyebrow transition-colors duration-200 hover:text-ink"
        >
          {collection.index} — {collection.name}
        </Link>
      ) : null}

      <h1 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.05] tracking-[-0.01em]">
        {product.name}
      </h1>

      <p className="mt-2 text-[15px] tabular-nums">{formatPrice(product.price)}</p>

      <p className="mt-6 max-w-[46ch] text-[13px] leading-relaxed text-muted">{product.description}</p>

      <div className="mt-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-muted">
        <span
          aria-hidden="true"
          className="h-[13px] w-[13px] rounded-full border border-hairline"
          style={{ backgroundColor: product.colourHex }}
        />
        {product.colour}
        <span aria-hidden="true">·</span>
        {product.material}
      </div>

      <div ref={sizeGroupRef} className="mt-6">
        <div className="flex items-baseline justify-between">
          <p className="text-[11px] uppercase tracking-[0.18em]" id="size-label">
            Size
          </p>
          <button
            type="button"
            className="text-[11px] uppercase tracking-[0.14em] text-muted underline decoration-hairline underline-offset-4 transition-colors duration-200 hover:text-ink"
          >
            Size guide
          </button>
        </div>

        <div
          role="group"
          aria-labelledby="size-label"
          aria-describedby={error ? "size-error" : undefined}
          className="mt-3 flex flex-wrap gap-1.5"
        >
          {product.sizes.map((option) => {
            const selected = size === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setSize(option);
                  setError(false);
                }}
                className={`h-10 min-w-12 border px-3 text-[11px] uppercase tracking-[0.12em] transition-colors duration-200 ${
                  selected
                    ? "border-ink bg-spark text-ink"
                    : "border-hairline text-ink hover:border-ink"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {error ? (
          <p id="size-error" role="alert" className="mt-2 text-[11px] uppercase tracking-[0.12em] text-oxblood">
            Select a size first
          </p>
        ) : null}
      </div>

      <motion.button
        type="button"
        onClick={handleAdd}
        animate={{ backgroundColor: added ? "#c8ff4d" : "#14120f", color: added ? "#14120f" : "#f6f4ef" }}
        transition={{ duration: 0.35, ease: EASE }}
        className="mt-6 flex h-13 w-full items-center justify-center py-4 text-[11px] uppercase tracking-[0.2em]"
      >
        {added ? "Added to cart" : `Add to cart — ${formatPrice(product.price)}`}
      </motion.button>

      <p className="mt-3 text-[11px] text-muted">
        Free standard delivery over $150. Returns within 30 days, unworn.
      </p>

      <div className="mt-10">
        <Accordion
          items={[
            {
              title: "Fabric & care",
              content: (
                <ul className="space-y-2">
                  {product.details.map((detail) => (
                    <li key={detail.label} className="grid grid-cols-[88px_1fr] gap-3">
                      <span className="text-[11px] uppercase tracking-[0.12em] text-ink/60">{detail.label}</span>
                      <span>{detail.value}</span>
                    </li>
                  ))}
                </ul>
              ),
            },
            {
              title: "Delivery & returns",
              content: (
                <p>
                  Standard delivery is free and arrives in 3–5 working days. Express is $12. Returns are free within
                  30 days, as long as the piece is unworn and the tags are attached.
                </p>
              ),
            },
            {
              title: "The studio",
              content: (
                <p>
                  Every piece is cut in small runs in Portugal and Italy, in workshops we visit twice a year. If
                  something needs mending, write to us and we will repair it at cost.
                </p>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}
