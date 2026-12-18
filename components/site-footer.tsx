import Link from "next/link";
import { collections } from "@/lib/products";

export default function SiteFooter() {
  return (
    <footer className="mt-24 bg-olive text-canvas md:mt-32">
      <div className="mx-auto max-w-[1680px] px-5 py-16 md:px-10 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-[13px] uppercase tracking-[0.36em]">Sable</p>
            <p className="mt-6 max-w-xs font-display text-2xl leading-[1.15] md:text-[28px]">
              Quiet clothes, cut with intent.
            </p>
            <p className="mt-6 max-w-xs text-[13px] leading-relaxed text-canvas/70">
              A small studio working in wool, cotton and vegetable-tanned leather. Made in Portugal and Italy, in
              workshops we have visited.
            </p>
          </div>

          <nav aria-label="Collections" className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-canvas/75">Collections</p>
            <ul className="mt-5 space-y-2.5 text-[13px]">
              {collections.map((collection) => (
                <li key={collection.id}>
                  <Link
                    href={`/shop?collection=${collection.id}`}
                    className="transition-opacity duration-300 hover:opacity-60"
                  >
                    {collection.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/shop" className="transition-opacity duration-300 hover:opacity-60">
                  All pieces
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Studio" className="md:col-span-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-canvas/75">Studio</p>
            <ul className="mt-5 space-y-2.5 text-[13px]">
              <li>
                <Link href="/about" className="transition-opacity duration-300 hover:opacity-60">
                  About
                </Link>
              </li>
              <li>
                <span className="text-canvas/70">Stockists</span>
              </li>
              <li>
                <span className="text-canvas/70">Care &amp; repairs</span>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-canvas/75">Contact</p>
            <ul className="mt-5 space-y-2.5 text-[13px]">
              <li>
                <a href="mailto:studio@sable.example" className="transition-opacity duration-300 hover:opacity-60">
                  studio@sable.example
                </a>
              </li>
              <li className="text-canvas/70">Mon–Fri, 9–18 CET</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-canvas/20 pt-6 text-[11px] uppercase tracking-[0.16em] text-canvas/75 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Sable Studio</p>
          <p>Front-end demo — mock catalogue, no orders are placed.</p>
        </div>
      </div>
    </footer>
  );
}
