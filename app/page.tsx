import {
  Collection,
  FifteenDays,
  Hero,
  JournalTeaser,
  RitualSteps,
  Science,
  SubscribeBanner,
  TrustStrip,
  WhatsInside,
} from "@/components/sections/home";
import { Newsletter } from "@/components/sections/newsletter";
import { Reviews } from "@/components/sections/reviews";
import { formatMoney } from "@/lib/format";
import { getProduct, getProducts } from "@/lib/shopify";
import { siteConfig } from "@/lib/site";
import type { Product } from "@/lib/shopify/types";

function subscriptionPrice(p?: Product) {
  const v = p?.variants[0];
  return v?.sellingPlanAllocations[0]?.priceAdjustments[0]?.price;
}

export default async function HomePage() {
  const [products, ritualBox, reset] = await Promise.all([
    getProducts({ first: 3 }),
    getProduct(siteConfig.handles.ritualBox),
    getProduct(siteConfig.handles.reset),
  ]);
  const sub = subscriptionPrice(ritualBox);

  return (
    <>
      <Hero />
      <TrustStrip />
      <RitualSteps />
      <Science />
      <Collection products={products} />
      <FifteenDays price={reset ? formatMoney(reset.priceRange.minVariantPrice) : undefined} />
      <WhatsInside />
      <Reviews />
      <SubscribeBanner
        price={sub ? formatMoney(sub) : undefined}
        compareAt={ritualBox ? formatMoney(ritualBox.priceRange.minVariantPrice) : undefined}
      />
      <JournalTeaser />
      <Newsletter />
    </>
  );
}
