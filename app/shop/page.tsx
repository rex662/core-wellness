import type { Metadata } from "next";
import { DuoButton } from "@/components/product/duo-button";
import { ShopGrid } from "@/components/product/shop-grid";
import { formatMoney } from "@/lib/format";
import { getProduct, getProducts } from "@/lib/shopify";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Shop", description: "Choose your ritual. One strip a day." };

export default async function ShopPage() {
  const [products, box, week] = await Promise.all([
    getProducts({ first: 100 }),
    getProduct(siteConfig.handles.ritualBox),
    getProduct(siteConfig.handles.week),
  ]);
  const currency = products[0]?.priceRange.minVariantPrice.currencyCode ?? "AUD";
  const duo = [box, week].map((p) => p?.variants.find((v) => v.availableForSale));

  return (
    <>
      <section className="page page-x flex flex-col gap-6 py-16 xl:py-[102px]">
        <p className="type-eyebrow whitespace-pre">{`THE COLLECTION    /    ${currency}`}</p>
        <h1 className="type-display-xl">
          Choose your <em className="font-normal italic">ritual.</em>
        </h1>
        <p className="type-body-l text-grey">One strip a day. Start with a week or settle into a four-week rhythm.</p>
      </section>

      <ShopGrid products={products} />

      {duo[0] && duo[1] && (
        <section className="bg-rose">
          <div className="page page-x flex flex-col gap-10 py-20 md:flex-row md:items-center md:gap-20 xl:py-[96px]">
            <div className="flex flex-1 flex-col gap-[18px]">
              <p className="type-eyebrow">The Duo</p>
              <h2 className="type-h2">
                One to keep. <em className="italic">One to give.</em>
              </h2>
              <p className="type-body">Pair The Ritual Box with The Week for someone you love.</p>
            </div>
            <DuoButton
              variantIds={[duo[0].id, duo[1].id]}
              label={`Add both — ${formatMoney({
                amount: String(Number(duo[0].price.amount) + Number(duo[1].price.amount)),
                currencyCode: duo[0].price.currencyCode,
              })}`}
            />
          </div>
        </section>
      )}
    </>
  );
}
