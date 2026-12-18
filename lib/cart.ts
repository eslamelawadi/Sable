"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = {
  key: string;
  slug: string;
  name: string;
  price: number;
  size: string;
  colour: string;
  imageId: string;
  qty: number;
};

export type CartStep = "cart" | "checkout" | "done";

type CartState = {
  lines: CartLine[];
  isOpen: boolean;
  step: CartStep;
  add: (line: Omit<CartLine, "key" | "qty">, qty?: number) => void;
  remove: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
  setStep: (step: CartStep) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isOpen: false,
      step: "cart",
      add: (line, qty = 1) => {
        const key = `${line.slug}-${line.size}`;
        const existing = get().lines.find((item) => item.key === key);
        if (existing) {
          set({
            lines: get().lines.map((item) =>
              item.key === key ? { ...item, qty: item.qty + qty } : item,
            ),
          });
          return;
        }
        set({ lines: [{ ...line, key, qty }, ...get().lines] });
      },
      remove: (key) => set({ lines: get().lines.filter((item) => item.key !== key) }),
      setQty: (key, qty) =>
        set({
          lines: get()
            .lines.map((item) => (item.key === key ? { ...item, qty: Math.max(1, Math.min(9, qty)) } : item))
            .filter((item) => item.qty > 0),
        }),
      clear: () => set({ lines: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      setStep: (step) => set({ step }),
    }),
    {
      name: "sable-cart",
      partialize: (state) => ({ lines: state.lines }),
    },
  ),
);

export function cartCount(lines: CartLine[]) {
  return lines.reduce((total, line) => total + line.qty, 0);
}

export function cartSubtotal(lines: CartLine[]) {
  return lines.reduce((total, line) => total + line.price * line.qty, 0);
}
