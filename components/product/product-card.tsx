import Image from "next/image";
import Link from "next/link";
import { formatMoney } from "@/lib/format";
import type { Product } from "@/lib/shopify/types";

/** Product card: packshot with white price chip, H3 title, caption subtitle. */
export function ProductCard({
  product,
  priority = false,
  tall = false,
}: {
  product: Product;
  priority?: boolean;
  /** Shop grid uses a 480px packshot, home collection a 4:5-ish crop. */
  tall?: boolean;
}) {
  const image = product.featuredImage;
  return (
    <Link href={`/products/${product.handle}`} className="group flex flex-col gap-4">
      <div
        className={`relative overflow-hidden bg-paper ${tall ? "aspect-[400/480]" : "aspect-[400/437]"}`}
      >
        {image && (
          <Image
            src={image.url}
            alt={image.altText ?? product.title}
            fill
            priority={priority}
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out-quart group-hover:scale-[1.03]"
          />
        )}
        <span className="type-action absolute top-4 left-4 bg-white px-3 py-[7px] text-charcoal xl:top-5 xl:left-5 xl:py-[10px]">
          {formatMoney(product.priceRange.minVariantPrice)}
        </span>
        {!product.availableForSale && (
          <span className="type-small absolute right-4 bottom-4 bg-charcoal px-2 py-1 text-white">Sold out</span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="type-h3">{product.title}</h3>
        {product.subtitle?.value && <p className="type-caption whitespace-pre-wrap">{product.subtitle.value}</p>}
      </div>
    </Link>
  );
}
