import type { Money } from "@/lib/shopify/types";

/** "$139", "$125.10" (en-AU, so AUD shows as "$"). Pass `fixed` for "$139.00". */
export function formatMoney({ amount, currencyCode }: Money, { fixed = false }: { fixed?: boolean } = {}) {
  const n = Number(amount);
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: fixed || !Number.isInteger(n) ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(n);
}

export const multiplyMoney = (m: Money, q: number): Money => ({
  amount: (Number(m.amount) * q).toFixed(2),
  currencyCode: m.currencyCode,
});
