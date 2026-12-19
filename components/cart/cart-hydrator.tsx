"use client";

import { useEffect } from "react";
import type { Cart } from "@/lib/shopify/types";
import { useCart } from "./cart-context";

export function CartHydrator({ cart }: { cart: Cart | undefined }) {
  const { hydrate } = useCart();
  useEffect(() => hydrate(cart), [cart, hydrate]);
  return null;
}
