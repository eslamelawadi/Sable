import type { Metadata } from "next";
import { Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/smooth-scroll";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import CartDrawer from "@/components/cart/cart-drawer";
import { FlightProvider } from "@/components/flight/flight-provider";

const grotesk = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const displayFace = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sable — quiet clothes, cut with intent",
    template: "%s — Sable",
  },
  description:
    "Sable is a small clothing studio working in wool, cotton and vegetable-tanned leather. Fifteen pieces across three collections.",
  openGraph: {
    title: "Sable — quiet clothes, cut with intent",
    description: "A small studio working in wool, cotton and leather. Made in Portugal and Italy.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${displayFace.variable}`}>
      <body className="bg-canvas text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:bg-ink focus:px-4 focus:py-2 focus:text-[11px] focus:uppercase focus:tracking-[0.16em] focus:text-canvas"
        >
          Skip to content
        </a>
        <FlightProvider>
          <SmoothScroll />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <CartDrawer />
        </FlightProvider>
      </body>
    </html>
  );
}
