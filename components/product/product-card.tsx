import Image from "next/image";
import Link from "next/link";
import { formatMoney } from "@/lib/format";
import type { Product } from "@/lib/shopify/types";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { minVariantPrice, maxVariantPrice } = product.priceRange;
  const hasRange = minVariantPrice.amount !== maxVariantPrice.amount;
  return (
    <Link href={`/products/${product.handle}`} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-card bg-surface">
        {product.featuredImage && (
          <Image
            src={product.featuredImage.url}
            alt={product.featuredImage.altText ?? product.title}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.03]"
          />
        )}
        {!product.availableForSale && (
          <span className="absolute top-3 left-3 rounded-full bg-canvas/90 px-2.5 py-1 text-xs font-medium">
            Sold out
          </span>
        )}
      </div>
      <div className="mt-3 flex flex-col gap-0.5">
        <h3 className="font-medium">{product.title}</h3>
        <p className="text-sm text-ink-muted tabular-nums">
          {hasRange ? "From " : ""}
          {formatMoney(minVariantPrice)}
        </p>
      </div>
    </Link>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  if (!products.length) {
    return <p className="py-16 text-center text-ink-muted">No products yet.</p>;
  }
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
      {products.map((p, i) => (
        <li key={p.id}>
          <ProductCard product={p} priority={i < 4} />
        </li>
      ))}
    </ul>
  );
}
