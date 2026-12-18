import type { Metadata } from "next";
import ShopView from "@/components/shop/shop-view";
import { collections, products, type CollectionId } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
  description: "All fifteen pieces across Long Line, Soft Structure and Warm Ground.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ collection?: string }>;
}) {
  const { collection } = await searchParams;
  const initialCollection = collections.find((item) => item.id === collection)?.id ?? null;

  return (
    <div className="mx-auto max-w-[1680px] px-5 md:px-10">
      <header className="border-b border-hairline pb-6 pt-10 md:pt-14">
        <h1 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.95]">Shop</h1>
        <p className="mt-4 max-w-[48ch] text-[13px] leading-relaxed text-muted">
          Fifteen pieces across three collections. Cut in small runs, restocked slowly, and photographed without
          retouching.
        </p>
      </header>

      <div className="pt-8 md:pt-10">
        <ShopView products={products} initialCollection={initialCollection as CollectionId | null} />
      </div>
    </div>
  );
}
