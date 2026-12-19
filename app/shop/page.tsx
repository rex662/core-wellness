import type { Metadata } from "next";
import { ProductGrid } from "@/components/product/product-card";
import { getProducts } from "@/lib/shopify";

export const metadata: Metadata = { title: "Shop", description: "Browse all products." };

export default async function ShopPage() {
  const products = await getProducts({ first: 100 });
  return (
    <div className="container-page pt-12 sm:pt-20">
      <h1 className="mb-10 text-headline font-semibold">Shop all</h1>
      <ProductGrid products={products} />
    </div>
  );
}
