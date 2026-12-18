import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/product/product-gallery";
import ProductPurchase from "@/components/product/product-purchase";
import ProductGrid from "@/components/product-grid";
import { getCollection, getProduct, products, relatedProducts } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Piece not found" };

  return {
    title: `${product.name} — ${product.colour}`,
    description: product.description.slice(0, 155),
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const collection = getCollection(product.collection);
  const related = relatedProducts(product);

  return (
    <div className="mx-auto max-w-[1680px] px-5 pt-6 md:px-10 md:pt-10">
      <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.16em] text-muted">
        <Link href="/shop" className="transition-colors duration-200 hover:text-ink">
          Shop
        </Link>
        {collection ? (
          <>
            <span aria-hidden="true"> / </span>
            <Link
              href={`/shop?collection=${collection.id}`}
              className="transition-colors duration-200 hover:text-ink"
            >
              {collection.name}
            </Link>
          </>
        ) : null}
        <span aria-hidden="true"> / </span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-20">
        <div className="lg:col-span-7">
          <ProductGallery product={product} />
        </div>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <ProductPurchase product={product} />
          </div>
        </div>
      </div>

      <section className="mt-24 border-t border-hairline pt-8 md:mt-32">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-[11px] uppercase tracking-[0.2em] text-muted">
            {collection ? `More from ${collection.name}` : "More pieces"}
          </h2>
          <Link
            href="/shop"
            className="text-[11px] uppercase tracking-[0.16em] text-muted transition-colors duration-300 hover:text-ink"
          >
            All pieces
          </Link>
        </div>
        <ProductGrid
          products={related}
          className="mt-7 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6 md:gap-y-12"
          sizes="(min-width: 768px) 24vw, 46vw"
        />
      </section>
    </div>
  );
}
