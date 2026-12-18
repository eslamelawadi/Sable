import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60svh] max-w-[1680px] flex-col items-start justify-center px-5 md:px-10">
      <p className="text-[11px] uppercase tracking-[0.2em] text-muted">404</p>
      <h1 className="mt-4 font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-tight">
        This piece has moved on.
      </h1>
      <p className="mt-4 max-w-[42ch] text-[13px] leading-relaxed text-muted">
        The page you were looking for is not here. The collection is a good place to start again.
      </p>
      <Link
        href="/shop"
        className="mt-8 inline-flex h-11 items-center border border-ink px-6 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 hover:bg-ink hover:text-canvas"
      >
        Shop the collection
      </Link>
    </div>
  );
}
