import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { imageUrl } from "@/lib/products";

export const metadata: Metadata = {
  title: "Studio",
  description: "Sable is a small clothing studio working in wool, cotton and vegetable-tanned leather.",
};

const images = [
  {
    id: "photo-1627130697816-4d71dbfe6a5b",
    alt: "A model in an ivory shirt and trousers beside a clay-coloured wall",
  },
  {
    id: "photo-1572705824045-3dd0c9a47945",
    alt: "Scattered studio photographs of garments, jewellery and desert dunes",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-[1680px] px-5 pt-12 md:px-10 md:pt-20">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted">The studio</p>
        <h1 className="mt-5 max-w-[18ch] font-display text-[clamp(2.4rem,6vw,4.8rem)] leading-[0.95] tracking-[-0.015em]">
          A wardrobe, reduced.
        </h1>
        <div className="mt-10 grid gap-8 border-t border-hairline pt-8 md:grid-cols-12">
          <p className="text-[13px] leading-relaxed text-muted md:col-span-5 md:col-start-1">
            Sable started in a two-room studio with a rail, a cutting table and a list of twelve pieces. We still
            work from that list. Each season we refine it rather than replace it, so a coat bought in 2026 is the
            same coat we would cut in 2031.
          </p>
          <p className="text-[13px] leading-relaxed text-muted md:col-span-5 md:col-start-7">
            We work in wool from Biella, cotton from Portugal and vegetable-tanned leather from Tuscany, and we
            name the workshop behind every piece. Nothing is finished with a logo. If something needs mending, send
            it back and we will repair it at cost.
          </p>
        </div>
      </section>

      <section className="mt-12 md:mt-16">
        <div className="relative h-[52svh] w-full overflow-hidden bg-surface md:h-[74svh]">
          <Image
            src={imageUrl(images[0].id, 2400)}
            alt={images[0].alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_30%]"
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1680px] px-5 pt-16 md:px-10 md:pt-24">
        <div className="grid gap-10 md:grid-cols-12 md:gap-14">
          <Reveal className="md:col-span-4">
            <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight">
              Made slowly, in small runs.
            </h2>
          </Reveal>
          <div className="md:col-span-7 md:col-start-6">
            <Reveal>
              <p className="text-[13px] leading-relaxed text-muted">
                Every piece is cut in runs of fewer than three hundred. It means restocks are slow and some things
                sell out for a season, which we think is the right trade: no warehouse full of unsold stock, no
                discounting the same coat three months later.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-hairline pt-8 text-[13px] md:grid-cols-3">
                {[
                  { term: "Pieces a season", value: "12" },
                  { term: "Workshops", value: "3" },
                  { term: "Years of repair", value: "5" },
                ].map((item) => (
                  <div key={item.term}>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">{item.term}</dt>
                    <dd className="mt-1 font-display text-3xl leading-none">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.12}>
              <Link
                href="/shop"
                className="mt-10 inline-flex items-center gap-2 border-b border-ink pb-1 text-[11px] uppercase tracking-[0.18em]"
              >
                Shop the pieces
                <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-[1680px] px-5 md:mt-24 md:px-10">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface">
          <Image
            src={imageUrl(images[1].id, 2200)}
            alt={images[1].alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>
    </div>
  );
}
