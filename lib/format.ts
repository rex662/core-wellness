import type { Money } from "@/lib/shopify/types";

export function formatMoney({ amount, currencyCode }: Money) {
  const n = Number(amount);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
  }).format(n);
}
