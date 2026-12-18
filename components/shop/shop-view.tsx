"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import ProductGrid from "@/components/product-grid";
import { collections, colours, sizes, type CollectionId, type Product } from "@/lib/products";

type Sort = "featured" | "price-asc" | "price-desc" | "new";

const sortOptions: { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "new", label: "New in" },
  { value: "price-asc", label: "Price ↑" },
  { value: "price-desc", label: "Price ↓" },
];

export default function ShopView({
  products,
  initialCollection,
}: {
  products: Product[];
  initialCollection: CollectionId | null;
}) {
  const reduce = useReducedMotion();
  const [activeCollections, setActiveCollections] = useState<CollectionId[]>(
    initialCollection ? [initialCollection] : [],
  );
  const [activeSizes, setActiveSizes] = useState<string[]>([]);
  const [activeColours, setActiveColours] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggle = <T,>(list: T[], value: T) =>
    list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

  const visible = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesCollection =
        activeCollections.length === 0 || activeCollections.includes(product.collection);
      const matchesSize =
        activeSizes.length === 0 || product.sizes.some((size) => activeSizes.includes(size));
      const matchesColour =
        activeColours.length === 0 || activeColours.includes(product.colour);
      return matchesCollection && matchesSize && matchesColour;
    });

    const sorted = [...filtered];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "new") sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));

    return sorted;
  }, [products, activeCollections, activeSizes, activeColours, sort]);

  const activeCount = activeCollections.length + activeSizes.length + activeColours.length;
  const signature = `${activeCollections.join()}|${activeSizes.join()}|${activeColours.join()}|${sort}`;

  const clearAll = () => {
    setActiveCollections([]);
    setActiveSizes([]);
    setActiveColours([]);
  };

  const filterPanel = (
    <div className="space-y-9">
      <fieldset>
        <legend className="eyebrow">Collection</legend>
        <div className="mt-3 space-y-1.5">
          {collections.map((collection) => {
            const active = activeCollections.includes(collection.id);
            return (
              <button
                key={collection.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCollections((current) => toggle(current, collection.id))}
                className={`flex w-full items-center justify-between gap-3 py-1 text-left text-[13px] transition-colors duration-200 ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`h-[9px] w-[9px] border transition-colors duration-200 ${
                      active ? "border-ink bg-ink" : "border-hairline"
                    }`}
                  />
                  {collection.name}
                </span>
                <span className="text-[11px] tabular-nums text-muted">
                  {products.filter((product) => product.collection === collection.id).length}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="eyebrow">Size</legend>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {sizes.map((size) => {
            const active = activeSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveSizes((current) => toggle(current, size))}
                className={`h-8 min-w-9 border px-2 text-[11px] uppercase tracking-[0.1em] transition-colors duration-200 ${
                  active
                    ? "border-ink bg-spark text-ink"
                    : "border-hairline text-muted hover:border-ink hover:text-ink"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="eyebrow">Colour</legend>
        <div className="mt-3 space-y-1.5">
          {colours.map((colour) => {
            const active = activeColours.includes(colour.name);
            return (
              <button
                key={colour.name}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveColours((current) => toggle(current, colour.name))}
                className={`flex w-full items-center gap-2.5 py-1 text-left text-[13px] transition-colors duration-200 ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-[13px] w-[13px] rounded-full border ${
                    active ? "border-ink ring-1 ring-ink ring-offset-2 ring-offset-canvas" : "border-hairline"
                  }`}
                  style={{ backgroundColor: colour.hex }}
                />
                {colour.name}
              </button>
            );
          })}
        </div>
      </fieldset>

      {activeCount > 0 ? (
        <button
          type="button"
          onClick={clearAll}
          className="text-[11px] uppercase tracking-[0.16em] text-muted underline decoration-hairline underline-offset-4 transition-colors duration-200 hover:text-ink"
        >
          Clear all
        </button>
      ) : null}
    </div>
  );

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,200px)_minmax(0,1fr)] lg:gap-x-14 xl:gap-x-20">
      <aside className="hidden lg:block">
        <div className="sticky top-28 pb-16">{filterPanel}</div>
      </aside>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
          <p aria-live="polite" className="text-[11px] uppercase tracking-[0.16em] text-muted">
            {visible.length} {visible.length === 1 ? "piece" : "pieces"}
            {activeCount > 0 ? ` of ${products.length}` : ""}
          </p>

          <div className="flex items-center gap-5">
            <button
              type="button"
              aria-expanded={filtersOpen}
              aria-controls="mobile-filters"
              onClick={() => setFiltersOpen((open) => !open)}
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] lg:hidden"
            >
              Filters
              <span className="tabular-nums text-muted">({activeCount})</span>
            </button>

            <label className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em]">
              <span className="text-muted">Sort</span>
              <span className="relative">
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value as Sort)}
                  className="appearance-none bg-transparent pr-4 text-[11px] uppercase tracking-[0.16em] text-ink"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <span aria-hidden="true" className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[9px]">
                  ▾
                </span>
              </span>
            </label>
          </div>
        </div>

        <div
          id="mobile-filters"
          className={`${filtersOpen ? "block" : "hidden"} border-b border-hairline py-8 lg:hidden`}
        >
          {filterPanel}
        </div>

        {visible.length === 0 ? (
          <div className="py-24">
            <p className="font-display text-3xl">Nothing matches those filters.</p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-6 inline-flex h-11 items-center border border-ink px-5 text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 hover:bg-ink hover:text-canvas"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <motion.div
            key={signature}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            <ProductGrid
              products={visible}
              className="grid grid-cols-2 gap-x-4 gap-y-10 pt-8 md:grid-cols-3 md:gap-x-6 md:gap-y-14 xl:gap-x-8"
              sizes="(min-width: 1280px) 26vw, (min-width: 768px) 30vw, 46vw"
              stagger={0.05}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}
