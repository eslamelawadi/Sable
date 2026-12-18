"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export type AccordionItem = {
  title: string;
  content: ReactNode;
};

export default function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.title ?? null);
  const id = useId();
  const reduce = useReducedMotion();

  return (
    <div className="border-t border-hairline">
      {items.map((item) => {
        const isOpen = open === item.title;
        const panelId = `${id}-${item.title.replace(/\s+/g, "-").toLowerCase()}`;
        return (
          <div key={item.title} className="border-b border-hairline">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : item.title)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left text-[11px] uppercase tracking-[0.18em] transition-opacity duration-200 hover:opacity-60"
              >
                {item.title}
                <span aria-hidden="true" className="relative h-3 w-3 shrink-0">
                  <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-ink" />
                  <motion.span
                    className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-ink"
                    animate={{ scaleY: isOpen ? 0 : 1 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    style={{ originY: 0.5 }}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="pb-5 text-[13px] leading-relaxed text-muted">{item.content}</div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
