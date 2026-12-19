"use client";

import { useMemo, useState, useTransition } from "react";
import { useCart } from "@/components/cart/cart-context";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { formatMoney, multiplyMoney } from "@/lib/format";
import type { Product, ProductVariant } from "@/lib/shopify/types";

type Selection = Record<string, string>;
const toSelection = (v: ProductVariant): Selection => Object.fromEntries(v.selectedOptions.map((o) => [o.name, o.value]));
const matches = (v: ProductVariant, sel: Selection) => v.selectedOptions.every((o) => sel[o.name] === o.value);

export function PurchasePanel({ product }: { product: Product }) {
  const { add, error } = useCart();
  const [isAdding, startAdding] = useTransition();

  const initial = product.variants.find((v) => v.availableForSale) ?? product.variants[0];
  const [selection, setSelection] = useState<Selection>(() => (initial ? toSelection(initial) : {}));
  const variant = product.variants.find((v) => matches(v, selection));

  const plans = useMemo(() => product.sellingPlanGroups.flatMap((g) => g.sellingPlans), [product]);
  const hasPlans = plans.length > 0;
  const [mode, setMode] = useState<"subscribe" | "once">(hasPlans ? "subscribe" : "once");
  const [planId, setPlanId] = useState(plans[0]?.id);
  const [quantity, setQuantity] = useState(1);

  const subscribing = mode === "subscribe" && Boolean(planId);
  const onceMoney = variant?.price;
  const subMoney =
    variant?.sellingPlanAllocations.find((a) => a.sellingPlan.id === planId)?.priceAdjustments[0]?.price ?? onceMoney;
  const unit = subscribing ? subMoney : onceMoney;
  const compareAt = subscribing && onceMoney && subMoney && subMoney.amount !== onceMoney.amount
    ? onceMoney
    : variant?.compareAtPrice && Number(variant.compareAtPrice.amount) > Number(variant.price.amount)
      ? variant.compareAtPrice
      : null;

  const options = product.options.filter((o) => !(o.values.length === 1 && o.values[0] === "Default Title"));
  const isAvailable = (name: string, value: string) =>
    product.variants.some((v) => v.availableForSale && matches(v, { ...selection, [name]: value }));
  const canAdd = Boolean(variant?.availableForSale) && (!product.requiresSellingPlan || subscribing);

  const discountLabel = (() => {
    if (!onceMoney || !subMoney) return "";
    const pct = Math.round((1 - Number(subMoney.amount) / Number(onceMoney.amount)) * 100);
    return pct > 0 ? ` ${pct}%` : "";
  })();

  return (
    <div className="flex flex-col gap-6">
      {unit && (
        <p className="flex items-center gap-[14px]">
          <span className="type-price">{formatMoney(unit)}</span>
          {compareAt && <s className="type-body text-grey">{formatMoney(compareAt)}</s>}
          <span className="type-small text-grey">{unit.currencyCode}</span>
        </p>
      )}

      {options.map((option) => (
        <fieldset key={option.id}>
          <legend className="type-eyebrow mb-3">{option.name}</legend>
          <div className="flex flex-wrap gap-3">
            {option.values.map((value) => {
              const selected = selection[option.name] === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelection((s) => ({ ...s, [option.name]: value }))}
                  className={`type-label border px-6 py-3 transition-colors ${
                    selected ? "border-rose bg-rose" : "border-line bg-white hover:border-charcoal"
                  } ${isAvailable(option.name, value) ? "" : "text-grey line-through"}`}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      {hasPlans && (
        <fieldset className="flex flex-col gap-[10px]">
          <legend className="sr-only">Purchase type</legend>
          <PurchaseOption
            checked={mode === "subscribe"}
            onSelect={() => setMode("subscribe")}
            label={`Subscribe & save${discountLabel}`}
            price={subMoney ? formatMoney(subMoney) : ""}
          />
          {mode === "subscribe" && (
            <label className="relative flex items-center border border-line">
              <span className="sr-only">Delivery frequency</span>
              <select
                value={planId}
                onChange={(e) => setPlanId(e.target.value)}
                className="type-label w-full cursor-pointer appearance-none bg-white px-4 py-[17px] focus:outline-none"
              >
                {plans.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
              <span aria-hidden className="pointer-events-none absolute right-4">
                ⌄
              </span>
            </label>
          )}
          {!product.requiresSellingPlan && (
            <PurchaseOption
              checked={mode === "once"}
              onSelect={() => setMode("once")}
              label="One-time purchase"
              price={onceMoney ? formatMoney(onceMoney) : ""}
            />
          )}
        </fieldset>
      )}

      <div className="flex gap-3">
        <QuantityStepper value={quantity} onChange={setQuantity} max={10} />
        <button
          type="button"
          disabled={!canAdd || isAdding}
          onClick={() =>
            variant &&
            startAdding(async () => {
              await add({ merchandiseId: variant.id, quantity, sellingPlanId: subscribing ? planId : undefined });
            })
          }
          className="btn btn-primary min-h-[54px] flex-1 px-4 py-0"
        >
          {!variant?.availableForSale
            ? "Sold out"
            : isAdding
              ? "Adding…"
              : `Add to bag${unit ? ` — ${formatMoney(multiplyMoney(unit, quantity))}` : ""}`}
        </button>
      </div>
      {error && (
        <p role="alert" className="type-caption -mt-3 text-red">
          {error}
        </p>
      )}
    </div>
  );
}

function PurchaseOption({
  checked,
  onSelect,
  label,
  price,
}: {
  checked: boolean;
  onSelect: () => void;
  label: string;
  price: string;
}) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 border px-4 py-[17px] transition-colors ${
        checked ? "border-rose bg-rose" : "border-line bg-white hover:border-charcoal"
      }`}
    >
      <input type="radio" name="purchase-type" checked={checked} onChange={onSelect} className="peer sr-only" />
      <img src={`/icons/${checked ? "radio-on" : "radio-off"}.svg`} alt="" width={16} height={16} />
      <span className="type-label flex-1 peer-focus-visible:underline">{label}</span>
      <span className="type-label">{price}</span>
    </label>
  );
}
