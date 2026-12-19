import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductGallery } from "@/components/product/product-gallery";
import { PurchasePanel } from "@/components/product/purchase-panel";
import { getProduct, getProducts } from "@/lib/shopify";
import { siteConfig } from "@/lib/site";

const PLACEHOLDER = "__none__";

export async function generateStaticParams() {
  try {
    const products = await getProducts({ first: 50 });
    if (products.length) return products.map((p) => ({ handle: p.handle }));
  } catch (e) {
    console.warn("[build] Could not prerender products; they'll render on first visit.", e);
  }
  // Cache Components needs at least one entry; unknown handles still render on demand.
  return [{ handle: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/products/[handle]">): Promise<Metadata> {
  const { handle } = await params;
  const product = handle === PLACEHOLDER ? undefined : await getProduct(handle);
  if (!product) return {};
  const image = product.featuredImage;
  return {
    title: product.seo.title || product.title,
    description: product.seo.description || product.description.slice(0, 160),
    openGraph: image ? { images: [{ url: image.url, width: image.width ?? undefined, height: image.height ?? undefined }] } : undefined,
  };
}

export default function ProductPage({ params }: PageProps<"/products/[handle]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductView params={params} />
    </Suspense>
  );
}

async function ProductView({ params }: { params: PageProps<"/products/[handle]">["params"] }) {
  const { handle } = await params;
  const product = handle === PLACEHOLDER ? undefined : await getProduct(handle);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.featuredImage?.url,
    brand: { "@type": "Brand", name: siteConfig.name },
    offers: {
      "@type": "AggregateOffer",
      availability: product.availableForSale ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      priceCurrency: product.priceRange.minVariantPrice.currencyCode,
      lowPrice: product.priceRange.minVariantPrice.amount,
      highPrice: product.priceRange.maxVariantPrice.amount,
    },
  };

  return (
    <div className="container-page pt-6 sm:pt-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} title={product.title} />
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h1 className="text-headline font-semibold">{product.title}</h1>
          <div className="mt-6">
            <PurchasePanel product={product} />
          </div>
          {product.descriptionHtml && (
            <div
              className="prose-product mt-10 border-t border-line pt-8 text-ink-muted"
              dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function ProductSkeleton() {
  return (
    <div className="container-page grid animate-pulse gap-10 pt-6 sm:pt-12 lg:grid-cols-2 lg:gap-16">
      <div className="aspect-square rounded-card bg-surface" />
      <div className="flex flex-col gap-4">
        <div className="h-10 w-2/3 rounded-lg bg-surface" />
        <div className="h-6 w-24 rounded-lg bg-surface" />
        <div className="mt-6 h-12 rounded-full bg-surface" />
      </div>
    </div>
  );
}
