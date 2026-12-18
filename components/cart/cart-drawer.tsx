"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { cartCount, cartSubtotal, useCart } from "@/lib/cart";
import { imageUrl } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { lockScroll, unlockScroll } from "@/lib/scroll";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function CartDrawer() {
  const isOpen = useCart((state) => state.isOpen);
  const closeCart = useCart((state) => state.closeCart);
  const lines = useCart((state) => state.lines);
  const step = useCart((state) => state.step);
  const setStep = useCart((state) => state.setStep);
  const remove = useCart((state) => state.remove);
  const setQty = useCart((state) => state.setQty);
  const clear = useCart((state) => state.clear);
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  const count = cartCount(lines);
  const subtotal = cartSubtotal(lines);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    lockScroll();

    const focusables = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((el) => el.offsetParent !== null);

    const raf = requestAnimationFrame(() => {
      // Focus the dialog itself so the first Tab lands on Close, without ringing a control.
      panelRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeCart();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKeyDown);
      unlockScroll();
      previous?.focus?.();
    };
  }, [isOpen, closeCart]);

  useEffect(() => {
    if (!isOpen && step !== "cart") {
      const id = window.setTimeout(() => setStep("cart"), 450);
      return () => window.clearTimeout(id);
    }
  }, [isOpen, step, setStep]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-[80]">
          <motion.div
            className="absolute inset-0 bg-ink/35"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            onClick={closeCart}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            tabIndex={-1}
            className="absolute right-0 top-0 outline-none flex h-full w-full max-w-[462px] flex-col bg-canvas shadow-[-30px_0_80px_-50px_rgba(20,18,15,0.55)]"
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.62, ease: EASE }}
          >
            <div className="flex items-center justify-between border-b border-hairline px-5 py-4 md:px-7 md:py-5">
              <h2 id="cart-title" className="text-[11px] uppercase tracking-[0.22em]">
                {step === "cart" ? `Cart (${count})` : step === "checkout" ? "Checkout" : "Confirmed"}
              </h2>
              <button
                type="button"
                onClick={closeCart}
                className="text-[11px] uppercase tracking-[0.18em] text-muted transition-colors duration-300 hover:text-ink"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain">
              {step === "cart" ? (
                lines.length === 0 ? (
                  <div className="flex h-full flex-col items-start justify-center px-5 py-16 md:px-7">
                    <p className="font-display text-3xl leading-tight">Your cart is empty.</p>
                    <p className="mt-3 max-w-[26ch] text-[13px] text-muted">
                      Pieces you add will wait here. Nothing is reserved until you check out.
                    </p>
                    <Link
                      href="/shop"
                      onClick={closeCart}
                      className="mt-8 inline-flex h-11 items-center bg-ink px-6 text-[11px] uppercase tracking-[0.18em] text-canvas transition-opacity duration-300 hover:opacity-80"
                    >
                      Browse the collection
                    </Link>
                  </div>
                ) : (
                  <motion.ul
                    className="divide-y divide-hairline"
                    initial="hidden"
                    animate="show"
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } } }}
                  >
                    {lines.map((line) => (
                      <motion.li
                        key={line.key}
                        layout="position"
                        variants={{
                          hidden: { opacity: 0, y: 14 },
                          show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                        }}
                        exit={{ opacity: 0 }}
                        className="flex gap-4 px-5 py-5 md:px-7"
                      >
                        <div className="relative h-[112px] w-[88px] shrink-0 overflow-hidden bg-surface">
                          <Image
                            src={imageUrl(line.imageId, 300)}
                            alt=""
                            fill
                            sizes="88px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="truncate text-[13px]">{line.name}</p>
                              <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted">
                                {line.colour} / {line.size}
                              </p>
                            </div>
                            <p className="tabular-nums text-[13px]">{formatPrice(line.price * line.qty)}</p>
                          </div>

                          <div className="mt-auto flex items-center justify-between pt-4">
                            <div className="flex items-center border border-hairline">
                              <button
                                type="button"
                                onClick={() => setQty(line.key, line.qty - 1)}
                                className="flex h-8 w-8 items-center justify-center text-[13px] transition-colors duration-200 hover:bg-surface disabled:opacity-30"
                                aria-label={`Decrease quantity of ${line.name}`}
                                disabled={line.qty <= 1}
                              >
                                −
                              </button>
                              <span className="w-7 text-center text-[12px] tabular-nums" aria-live="polite">
                                {line.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQty(line.key, line.qty + 1)}
                                className="flex h-8 w-8 items-center justify-center text-[13px] transition-colors duration-200 hover:bg-surface disabled:opacity-30"
                                aria-label={`Increase quantity of ${line.name}`}
                                disabled={line.qty >= 9}
                              >
                                +
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => remove(line.key)}
                              className="text-[11px] uppercase tracking-[0.14em] text-muted transition-colors duration-200 hover:text-ink"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </motion.ul>
                )
              ) : null}

              {step === "checkout" ? (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="px-5 py-6 md:px-7"
                >
                  <p className="text-[11px] uppercase tracking-[0.18em] text-muted">Delivery</p>
                  <div className="mt-4 space-y-3 border border-hairline p-4 text-[13px]">
                    <div className="flex items-center justify-between">
                      <span>Standard, 3–5 days</span>
                      <span className="text-muted">Free</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Express, 1–2 days</span>
                      <span className="text-muted">$12</span>
                    </div>
                  </div>

                  <p className="mt-8 text-[11px] uppercase tracking-[0.18em] text-muted">Summary</p>
                  <dl className="mt-4 space-y-2.5 text-[13px]">
                    <div className="flex justify-between">
                      <dt className="text-muted">Subtotal</dt>
                      <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted">Shipping</dt>
                      <dd className="tabular-nums">Free</dd>
                    </div>
                    <div className="flex justify-between border-t border-hairline pt-3">
                      <dt>Total</dt>
                      <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
                    </div>
                  </dl>

                  <p className="mt-8 text-[12px] leading-relaxed text-muted">
                    This is a demo checkout. No payment is taken, no card is requested and nothing ships.
                  </p>
                </motion.div>
              ) : null}

              {step === "done" ? (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="px-5 py-6 md:px-7"
                >
                  <div className="bg-spark px-5 py-6 text-ink">
                    <p className="text-[11px] uppercase tracking-[0.18em]">Order placed</p>
                    <p className="mt-3 font-display text-3xl leading-tight">Thank you.</p>
                    <p className="mt-2 text-[12px]">
                      Order SBL-{String(1400 + count * 7).padStart(4, "0")} — a demo confirmation.
                    </p>
                  </div>
                  <p className="mt-6 text-[13px] leading-relaxed text-muted">
                    Nothing was charged and nothing will be posted. The cart is emptied and your saved pieces are
                    cleared.
                  </p>
                </motion.div>
              ) : null}
            </div>

            <div className="border-t border-hairline px-5 py-5 md:px-7">
              {step === "cart" ? (
                <>
                  <div className="flex items-baseline justify-between text-[13px]">
                    <span className="uppercase tracking-[0.16em] text-muted">Subtotal</span>
                    <span className="tabular-nums">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-muted">Shipping and taxes calculated at checkout.</p>
                  <button
                    type="button"
                    onClick={() => setStep("checkout")}
                    disabled={lines.length === 0}
                    className="mt-4 flex h-12 w-full items-center justify-center bg-ink text-[11px] uppercase tracking-[0.18em] text-canvas transition-opacity duration-300 hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    Checkout
                  </button>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="mt-3 w-full py-2 text-[11px] uppercase tracking-[0.16em] text-muted transition-colors duration-200 hover:text-ink"
                  >
                    Continue shopping
                  </button>
                </>
              ) : null}

              {step === "checkout" ? (
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep("cart")}
                    className="flex h-12 flex-1 items-center justify-center border border-hairline text-[11px] uppercase tracking-[0.18em] transition-colors duration-200 hover:bg-surface"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep("done")}
                    className="flex h-12 flex-[2] items-center justify-center bg-ink text-[11px] uppercase tracking-[0.18em] text-canvas transition-opacity duration-300 hover:opacity-85"
                  >
                    Place order — {formatPrice(subtotal)}
                  </button>
                </div>
              ) : null}

              {step === "done" ? (
                <button
                  type="button"
                  onClick={() => {
                    clear();
                    setStep("cart");
                    closeCart();
                  }}
                  className="flex h-12 w-full items-center justify-center bg-ink text-[11px] uppercase tracking-[0.18em] text-canvas transition-opacity duration-300 hover:opacity-85"
                >
                  Continue shopping
                </button>
              ) : null}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
