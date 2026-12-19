import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductCard } from "@/components/product/product-card";
import { ProductGallery } from "@/components/product/product-gallery";
import { PurchasePanel } from "@/components/product/purchase-panel";
import { IngredientTable, Science } from "@/components/sections/home";
import { Reviews } from "@/components/sections/reviews";
import { Accordion } from "@/components/ui/accordion";
import { RichTitle } from "@/components/ui/rich-title";
import { formatComparison, productDetails, productFaqs } from "@/lib/content";
import { getProduct, getProducts } from "@/lib/shopify";
import { siteConfig } from "@/lib/site";
import Image from "next/image";

const PLACEHOLDER = "__none__";

export async function generateStaticParams() {
  try {
    const products = await getProducts({ first: 50 });
    if (products.length) return products.map((p) => ({ handle: p.handle }));
  } catch (e) {
    console.warn("[build] Could not prerender products; they'll render on first visit.", e);
  }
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
  const related = (await getProducts({ first: 6 })).filter((p) => p.handle !== product.handle).slice(0, 2);

  const rating = parseRating(product.rating?.value);
  const ratingCount = product.ratingCount?.value ? Number(product.ratingCount.value) : null;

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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <section className="page page-x pt-6 pb-20 md:pt-16 xl:pb-[128px]">
        <div className="flex flex-col gap-10 md:flex-row md:gap-12 xl:gap-[84px]">
          <div className="md:w-1/2 xl:w-auto">
            <ProductGallery images={product.images} title={product.title} />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-6">
            <div className="flex flex-col gap-[14px]">
              <p className="type-eyebrow">{product.productType || "Daily supplement strips"}</p>
              <h1 className="type-h2">
                <RichTitle text={product.title} />
              </h1>
              {rating && ratingCount ? (
                <p className="flex items-center gap-3">
                  <span className="type-label" aria-hidden>
                    {"★ ".repeat(Math.round(rating)).trim()}
                  </span>
                  <span className="type-caption whitespace-pre text-grey">{`${rating.toFixed(1)}   /   ${ratingCount} reviews`}</span>
                </p>
              ) : null}
            </div>
            <PurchasePanel product={product} />
            <p className="type-caption text-center whitespace-pre-wrap">{productDetails.assurances.join("   ·   ")}</p>
            {product.description && <p className="type-body">{product.description}</p>}
            <div>
              <Accordion question="What’s inside (22 actives)">
                <div className="text-charcoal">
                  <IngredientTable compact />
                </div>
              </Accordion>
              <Accordion question="How to take">{productDetails.howToTake}</Accordion>
              <Accordion question="Testing & certificates">{productDetails.testing}</Accordion>
              <Accordion question="Shipping & returns">{productDetails.shipping}</Accordion>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="page page-x section-y flex flex-col gap-10 md:flex-row md:items-center md:gap-12 xl:gap-[88px]">
          <div className="relative aspect-square md:w-[45%] xl:w-[556px] xl:shrink-0">
            <Image src="/images/ritual-dissolving-strip.jpg" alt="A strip dissolving" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-1 flex-col gap-6">
            <p className="type-eyebrow">The Format</p>
            <h2 className="type-display-l">
              Why a <em className="font-normal italic">strip?</em>
            </h2>
            <ul className="border-t border-line">
              {formatComparison.map((f) => (
                <li key={f.format} className="flex flex-col gap-1 border-b border-line py-[22px] sm:flex-row sm:gap-[18px]">
                  <span className="type-body-l w-[140px] shrink-0">{f.format}</span>
                  <span className="type-body">{f.body}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Science image="/images/shop-ritual-box.jpg" />
      <Reviews />

      <section className="page page-x section-y flex flex-col gap-10 md:flex-row md:gap-[96px]">
        <div className="flex flex-col gap-5 md:w-[448px] md:shrink-0">
          <p className="type-eyebrow">FAQ</p>
          <h2 className="type-h2">
            Common <em className="italic">questions.</em>
          </h2>
        </div>
        <div className="flex-1">
          {productFaqs.map((f, i) => (
            <Accordion key={f.q} question={f.q} defaultOpen={i === 0}>
              {f.a}
            </Accordion>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-paper">
          <div className="page page-x section-y flex flex-col gap-12">
            <h2 className="type-display-l">
              Pairs well <em className="font-normal italic">with.</em>
            </h2>
            <ul className="grid gap-12 md:grid-cols-2 md:gap-6 xl:w-[824px]">
              {related.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} tall />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

function ProductSkeleton() {
  return (
    <div className="page page-x flex animate-pulse flex-col gap-10 pt-6 md:flex-row md:pt-16 xl:gap-[84px]">
      <div className="aspect-[628/670] bg-paper md:w-1/2 xl:w-[628px]" />
      <div className="flex flex-1 flex-col gap-4">
        <div className="h-4 w-40 bg-paper" />
        <div className="h-14 w-2/3 bg-paper" />
        <div className="h-8 w-28 bg-paper" />
        <div className="mt-6 h-[58px] bg-paper" />
      </div>
    </div>
  );
}

function parseRating(raw?: string) {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw);
    const n = Number(typeof v === "object" && v ? v.value : v);
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch {
    return null;
  }
}
