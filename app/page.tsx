import Link from "next/link";
import { ProductGrid } from "@/components/product/product-card";
import { getProducts } from "@/lib/shopify";

export default async function HomePage() {
  const products = await getProducts({ first: 8 });

  return (
    <>
      <section className="container-page flex flex-col items-center py-20 text-center sm:py-32">
        <p className="mb-4 text-sm font-medium tracking-wide text-ink-muted uppercase">Daily essentials</p>
        <h1 className="max-w-3xl text-display font-semibold">Wellness, simplified.</h1>
        <p className="mt-6 max-w-xl text-lg text-ink-muted sm:text-xl">
          Clean, science-backed supplements with nothing you don&apos;t need.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn btn-primary">
            Shop all
          </Link>
          <Link href="/about" className="btn btn-secondary">
            Our approach
          </Link>
        </div>
      </section>

      <section className="container-page">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-headline font-semibold">Bestsellers</h2>
          <Link href="/shop" className="text-sm text-accent hover:underline">
            View all
          </Link>
        </div>
        <ProductGrid products={products} />
      </section>

      <section className="container-page mt-24 grid gap-4 sm:grid-cols-3">
        {[
          ["Third-party tested", "Every batch verified for purity and potency."],
          ["Clean formulas", "No fillers, artificial colors or unnecessary additives."],
          ["Subscribe & save", "Never run out. Skip or cancel anytime."],
        ].map(([title, body]) => (
          <div key={title} className="rounded-card bg-surface p-8">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-ink-muted">{body}</p>
          </div>
        ))}
      </section>
    </>
  );
}
