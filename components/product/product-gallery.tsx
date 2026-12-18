"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { imageUrl, type Product } from "@/lib/products";
import { useFlight } from "@/components/flight/flight-provider";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const heroRef = useRef<HTMLDivElement>(null);
  const { registerTarget, isHidden } = useFlight();
  const reduce = useReducedMotion();
  const hidden = isHidden(product.slug);

  useLayoutEffect(() => {
    const node = heroRef.current;
    if (!node) return;
    let frame = 0;
    frame = requestAnimationFrame(() => {
      // Layout offsets ignore the page-transition transform, so the flight lands exactly
      // where the image settles rather than where it was mid-fade.
      let x = 0;
      let y = 0;
      let el: HTMLElement | null = node;
      while (el) {
        x += el.offsetLeft;
        y += el.offsetTop;
        el = el.offsetParent as HTMLElement | null;
      }
      const scrollY = window.scrollY || window.pageYOffset || 0;
      registerTarget(product.slug, { x, y: y - scrollY, w: node.offsetWidth, h: node.offsetHeight });
    });
    return () => cancelAnimationFrame(frame);
  }, [product.slug, registerTarget]);

  const handleMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (event.pointerType !== "mouse" || reduce) return;
      const rect = event.currentTarget.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      setOrigin(`${x}% ${y}%`);
      setZoomed(true);
    },
    [reduce],
  );

  return (
    <div>
      <div
        ref={heroRef}
        className="relative aspect-[4/5] w-full overflow-hidden bg-surface"
        onPointerMove={handleMove}
        onPointerLeave={() => setZoomed(false)}
      >
        {product.images.map((image, index) => (
          <motion.div
            key={image.id}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: index === active ? 1 : 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            style={{ zIndex: index === active ? 2 : 1 }}
            aria-hidden={index !== active}
          >
            <motion.div
              className="absolute inset-0"
              animate={{ scale: zoomed && index === active ? 1.5 : 1 }}
              transition={{ duration: 0.9, ease: EASE }}
              style={{ transformOrigin: origin }}
            >
              <Image
                src={imageUrl(image.id, 1400)}
                alt={image.alt}
                fill
                priority={index === 0}
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        ))}

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-surface"
          initial={false}
          animate={{ opacity: hidden ? 1 : 0 }}
          transition={{ duration: 0.18 }}
          style={{ zIndex: 3 }}
        />
      </div>

      <div className="mt-3 flex gap-3" role="group" aria-label={`${product.name} images`}>
        {product.images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`View image ${index + 1} of ${product.images.length}`}
            aria-pressed={index === active}
            className={`relative aspect-[4/5] w-[72px] overflow-hidden border transition-colors duration-300 md:w-[86px] ${
              index === active ? "border-ink" : "border-transparent hover:border-hairline"
            }`}
          >
            <Image src={imageUrl(image.id, 240)} alt="" fill sizes="86px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
