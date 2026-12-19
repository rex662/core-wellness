import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getShopPolicy } from "@/lib/shopify";

export const metadata: Metadata = { title: "Privacy policy" };

export default async function PrivacyPage() {
  const policy = await getShopPolicy("privacyPolicy");
  if (!policy?.body) notFound();
  return (
    <article className="page page-x flex flex-col gap-10 py-16 md:py-24">
      <div className="flex flex-col gap-6">
        <p className="type-eyebrow">Legal</p>
        <h1 className="type-display-l">{policy.title}</h1>
      </div>
      {/* Policy HTML is authored by the merchant in Shopify admin. */}
      <div className="prose-product max-w-[760px]" dangerouslySetInnerHTML={{ __html: policy.body }} />
    </article>
  );
}
