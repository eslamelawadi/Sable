"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { motion } from "motion/react";

export type Rect = { x: number; y: number; w: number; h: number };

type Flight = {
  slug: string;
  src: string;
  from: Rect;
  to: Rect | null;
  revealed: boolean;
};

type FlightContextValue = {
  begin: (input: { slug: string; src: string; rect: DOMRect }) => void;
  registerTarget: (slug: string, rect: Rect | null) => void;
  isHidden: (slug: string) => boolean;
};

const FlightContext = createContext<FlightContextValue | null>(null);

const EASE = [0.22, 1, 0.36, 1] as const;

export function FlightProvider({ children }: { children: ReactNode }) {
  const [flight, setFlight] = useState<Flight | null>(null);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const finish = useCallback(() => {
    setFlight((current) => (current ? { ...current, revealed: true } : current));
    const id = window.setTimeout(() => setFlight(null), 200);
    timers.current.push(id);
  }, []);

  const begin = useCallback(
    ({ slug, src, rect }: { slug: string; src: string; rect: DOMRect }) => {
      clearTimers();
      setFlight({
        slug,
        src,
        from: { x: rect.left, y: rect.top, w: rect.width, h: rect.height },
        to: null,
        revealed: false,
      });

      // Failsafe: never leave the destination hidden if the page never reports its image back.
      const id = window.setTimeout(() => {
        setFlight((current) => (current && current.slug === slug ? { ...current, revealed: true } : current));
        const clear = window.setTimeout(() => setFlight(null), 220);
        timers.current.push(clear);
      }, 1900);
      timers.current.push(id);
    },
    [clearTimers],
  );

  const registerTarget = useCallback((slug: string, rect: Rect | null) => {
    if (!rect || rect.w <= 0 || rect.h <= 0) return;
    setFlight((current) => {
      if (!current || current.slug !== slug || current.to) return current;
      return { ...current, to: rect };
    });
  }, []);

  const isHidden = useCallback(
    (slug: string) => Boolean(flight && flight.slug === slug && !flight.revealed),
    [flight],
  );

  const value = { begin, registerTarget, isHidden };

  return (
    <FlightContext.Provider value={value}>
      {children}
      {flight && flight.to && !flight.revealed ? (
        <motion.div
          key={flight.slug}
          aria-hidden="true"
          className="pointer-events-none fixed z-[70] overflow-hidden bg-surface"
          style={{
            left: flight.to.x,
            top: flight.to.y,
            width: flight.to.w,
            height: flight.to.h,
            transformOrigin: "top left",
          }}
          initial={{
            x: flight.from.x - flight.to.x,
            y: flight.from.y - flight.to.y,
            scaleX: flight.from.w / flight.to.w,
            scaleY: flight.from.h / flight.to.h,
          }}
          animate={{ x: 0, y: 0, scaleX: 1, scaleY: 1 }}
          transition={{ duration: 0.82, ease: EASE }}
          onAnimationComplete={finish}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={flight.src} alt="" className="h-full w-full object-cover" />
        </motion.div>
      ) : null}
    </FlightContext.Provider>
  );
}

export function useFlight() {
  const context = useContext(FlightContext);
  if (!context) {
    throw new Error("useFlight must be used inside FlightProvider");
  }
  return context;
}
