import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/home/hero";
import ProductGrid from "@/components/product-grid";
import { Reveal } from "@/components/reveal";
import { collections, imageUrl, newArrivals } from "@/lib/products";

const toneClass: Record<string, string> = {
  olive: "bg-olive",
  oxblood: "bg-oxblood",
  ink: "bg-ink",
};

const split = collections.filter((collection) => collection.id !== "soft-structure");

const band = {
  id: "photo-1558769132-cb1aea458c5e",
  alt: "A rail of bone, camel and clay garments in the studio",
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-[1680px] px-5 pt-14 md:px-10 md:pt-20">
        <div className="flex items-end justify-between gap-4 border-b border-hairline pb-3">
          <h2 className="text-[11px] uppercase tracking-[0.2em] text-muted">New arrivals</h2>
          <Link
            href="/shop"
            className="text-[11px] uppercase tracking-[0.16em] text-muted transition-colors duration-300 hover:text-ink"
          >
            All pieces
          </Link>
        </div>
        <ProductGrid
          products={newArrivals}
          priorityFirst
          className="mt-7 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6 md:gap-y-12"
          sizes="(min-width: 768px) 24vw, 46vw"
        />
      </section>

      <section className="mx-auto max-w-[1680px] px-5 pt-20 md:px-10 md:pt-32">
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {split.map((collection) => (
            <Reveal key={collection.id}>
              <Link href={`/shop?collection=${collection.id}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface md:aspect-[5/6]">
                  <Image
                    src={imageUrl(collection.image.id, 1400)}
                    alt={collection.image.alt}
                    fill
                    sizes="(min-width: 768px) 48vw, 100vw"
                    className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className={`${toneClass[collection.tone]} px-5 py-7 md:px-8 md:py-9`}>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-canvas/75">
                    {collection.index} — {collection.kicker}
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-tight text-canvas">
                    {collection.name}
                  </h3>
                  <p className="mt-3 max-w-[36ch] text-[13px] leading-relaxed text-canvas/75">
                    {collection.blurb}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-canvas">
                    View collection
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1680px] px-5 pt-20 md:px-10 md:pt-32">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">The studio</p>
          <p className="mt-6 font-display text-[clamp(1.65rem,3.1vw,2.6rem)] leading-[1.18]">
            Twelve pieces a season, in wool, cotton and leather. The workshops that cut them are named on every
            page, and nothing here is designed to be replaced next spring.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 border-b border-ink pb-1 text-[11px] uppercase tracking-[0.18em]"
          >
            About the studio
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </section>

      <section className="mt-16 md:mt-24">
        <div className="relative h-[44svh] w-full overflow-hidden bg-surface md:h-[62svh]">
          <Image
            src={imageUrl(band.id, 2400)}
            alt={band.alt}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </section>
    </>
  );
}
