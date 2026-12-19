"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/shopify/types";
import { ProductCard } from "./product-card";

const FILTERS = [
  { id: "all", label: "All", test: () => true },
  { id: "starter", label: "Starter", test: (p: Product) => p.tags.some((t) => /starter/i.test(t)) },
  { id: "subscription", label: "Subscription", test: (p: Product) => p.sellingPlanGroups.length > 0 },
  { id: "gifts", label: "Gifts", test: (p: Product) => p.tags.some((t) => /gift/i.test(t)) },
] as const;

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price, low to high" },
  { id: "price-desc", label: "Price, high to low" },
] as const;

const price = (p: Product) => Number(p.priceRange.minVariantPrice.amount);

export function ShopGrid({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [sort, setSort] = useState<(typeof SORTS)[number]["id"]>("featured");

  const shown = useMemo(() => {
    const f = FILTERS.find((x) => x.id === filter)!;
    const list = products.filter((p) => f.test(p));
    if (sort === "price-asc") list.sort((a, b) => price(a) - price(b));
    if (sort === "price-desc") list.sort((a, b) => price(b) - price(a));
    return list;
  }, [products, filter, sort]);

  return (
    <>
      <div className="page page-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="-mx-5 flex gap-3 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label="Filter products">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`type-label shrink-0 border px-6 py-3 transition-colors ${
                filter === f.id ? "border-rose bg-rose" : "border-line bg-white hover:border-charcoal"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <label className="type-eyebrow flex items-center gap-2">
          <span>Sort by:</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="type-eyebrow cursor-pointer appearance-none bg-transparent pr-5 focus:outline-none"
            style={{ backgroundImage: "none" }}
          >
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
          <span aria-hidden className="-ml-4">↓</span>
        </label>
      </div>

      <div className="page page-x pt-9 pb-20 xl:pb-[160px]">
        {shown.length ? (
          <ul className="grid gap-12 md:grid-cols-3 md:gap-6">
            {shown.map((p, i) => (
              <li key={p.id}>
                <ProductCard product={p} tall priority={i < 3} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="type-body py-20 text-center text-grey">Nothing here yet.</p>
        )}
      </div>
    </>
  );
}
