"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";
import type { MouseEvent } from "react";
import { imageUrl, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { useFlight } from "@/components/flight/flight-provider";

type Props = {
  product: Product;
  priority?: boolean;
  sizes?: string;
  index?: number;
};

export default function ProductCard({
  product,
  priority = false,
  sizes = "(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 50vw",
}: Props) {
  const router = useRouter();
  const { begin } = useFlight();
  const reduce = useReducedMotion();
  const mediaRef = useRef<HTMLDivElement>(null);

  const href = `/product/${product.slug}`;
  const [primary, secondary] = product.images;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      reduce
    ) {
      return;
    }
    const node = mediaRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (rect.width < 40) return;
    event.preventDefault();
    begin({ slug: product.slug, src: imageUrl(primary.id, 1400), rect });
    router.push(href);
  };

  return (
    <article className="group">
      <Link
        href={href}
        onClick={handleClick}
        className="block focus-visible:outline-offset-4"
        aria-label={`${product.name}, ${product.colour}, ${formatPrice(product.price)}`}
      >
        <div ref={mediaRef} className="relative aspect-[4/5] overflow-hidden bg-surface">
          <Image
            src={imageUrl(primary.id, 900)}
            alt={primary.alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
          <Image
            src={imageUrl(secondary.id, 900)}
            alt=""
            aria-hidden="true"
            fill
            sizes={sizes}
            className="object-cover opacity-0 transition-[opacity,transform] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:opacity-100"
          />
          {product.isNew ? (
            <span className="absolute left-3 top-3 bg-canvas/90 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-ink">
              New
            </span>
          ) : null}
        </div>

        <div className="mt-3 flex items-baseline justify-between gap-4 text-[13px]">
          <span className="transition-opacity duration-300 group-hover:opacity-70">{product.name}</span>
          <span className="tabular-nums text-muted">{formatPrice(product.price)}</span>
        </div>
        <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-muted">{product.colour}</p>
      </Link>
    </article>
  );
}
