"use client";

import { useMemo, useState, useTransition } from "react";
import { useCart } from "@/components/cart/cart-context";
import { formatMoney } from "@/lib/format";
import type { Product, ProductVariant } from "@/lib/shopify/types";

type Selection = Record<string, string>;

const toSelection = (v: ProductVariant): Selection =>
  Object.fromEntries(v.selectedOptions.map((o) => [o.name, o.value]));

const matches = (v: ProductVariant, sel: Selection) => v.selectedOptions.every((o) => sel[o.name] === o.value);

export function PurchasePanel({ product }: { product: Product }) {
  const { add, error } = useCart();
  const [isAdding, startAdding] = useTransition();

  const initial = product.variants.find((v) => v.availableForSale) ?? product.variants[0];
  const [selection, setSelection] = useState<Selection>(() => (initial ? toSelection(initial) : {}));
  const variant = product.variants.find((v) => matches(v, selection));

  const plans = useMemo(() => product.sellingPlanGroups.flatMap((g) => g.sellingPlans), [product]);
  const [mode, setMode] = useState<"once" | "subscribe">(product.requiresSellingPlan ? "subscribe" : "once");
  const [planId, setPlanId] = useState(plans[0]?.id);
  const [quantity, setQuantity] = useState(1);

  const subscribing = mode === "subscribe" && Boolean(planId);
  const subPrice = variant?.sellingPlanAllocations.find((a) => a.sellingPlan.id === planId)?.priceAdjustments[0]?.price;
  const price = subscribing && subPrice ? subPrice : variant?.price;

  const visibleOptions = product.options.filter((o) => !(o.values.length === 1 && o.values[0] === "Default Title"));

  const isValueAvailable = (name: string, value: string) =>
    product.variants.some((v) => v.availableForSale && matches(v, { ...selection, [name]: value }));

  const canAdd = Boolean(variant?.availableForSale) && (!product.requiresSellingPlan || subscribing);

  return (
    <div className="flex flex-col gap-8">
      {price && (
        <p className="text-2xl tabular-nums">
          {formatMoney(price)}
          {variant?.compareAtPrice && Number(variant.compareAtPrice.amount) > Number(price.amount) && (
            <s className="ml-2 text-lg text-ink-muted">{formatMoney(variant.compareAtPrice)}</s>
          )}
        </p>
      )}

      {visibleOptions.map((option) => (
        <fieldset key={option.id}>
          <legend className="mb-3 text-sm font-medium">{option.name}</legend>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const selected = selection[option.name] === value;
              const available = isValueAvailable(option.name, value);
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelection((s) => ({ ...s, [option.name]: value }))}
                  className={`min-h-11 rounded-xl border px-4 text-sm transition-colors ${
                    selected ? "border-ink ring-1 ring-ink" : "border-line hover:border-ink-muted"
                  } ${available ? "" : "text-ink-muted line-through"}`}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      {plans.length > 0 && (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-3 text-sm font-medium">Purchase type</legend>
          {!product.requiresSellingPlan && (
            <PurchaseOption checked={mode === "once"} onSelect={() => setMode("once")} title="One-time purchase" />
          )}
          <PurchaseOption
            checked={mode === "subscribe"}
            onSelect={() => setMode("subscribe")}
            title="Subscribe & save"
            subtitle="Skip or cancel anytime."
          >
            {mode === "subscribe" && plans.length > 1 && (
              <select
                value={planId}
                onChange={(e) => setPlanId(e.target.value)}
                className="mt-3 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm"
                aria-label="Delivery frequency"
              >
                {plans.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            )}
          </PurchaseOption>
        </fieldset>
      )}

      <div className="flex gap-3">
        <label className="sr-only" htmlFor="qty">
          Quantity
        </label>
        <select
          id="qty"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="min-h-12 rounded-full border border-line bg-canvas px-4"
        >
          {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
        <button
          type="button"
          disabled={!canAdd || isAdding}
          onClick={() =>
            variant &&
            startAdding(async () => {
              await add({
                merchandiseId: variant.id,
                quantity,
                sellingPlanId: subscribing ? planId : undefined,
              });
            })
          }
          className="btn btn-primary min-h-12 flex-1 text-base"
        >
          {!variant?.availableForSale ? "Sold out" : isAdding ? "Adding…" : "Add to bag"}
        </button>
      </div>
      {error && (
        <p role="alert" className="-mt-4 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

function PurchaseOption({
  checked,
  onSelect,
  title,
  subtitle,
  children,
}: {
  checked: boolean;
  onSelect: () => void;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <label
      className={`block cursor-pointer rounded-xl border p-4 transition-colors ${
        checked ? "border-ink ring-1 ring-ink" : "border-line hover:border-ink-muted"
      }`}
    >
      <span className="flex items-center gap-3">
        <input type="radio" name="purchase-type" checked={checked} onChange={onSelect} className="accent-ink" />
        <span>
          <span className="block text-sm font-medium">{title}</span>
          {subtitle && <span className="block text-xs text-ink-muted">{subtitle}</span>}
        </span>
      </span>
      {children}
    </label>
  );
}
