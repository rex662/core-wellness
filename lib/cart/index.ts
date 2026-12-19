import "server-only";

import { cookies } from "next/headers";
import { getCart } from "@/lib/shopify";

export const CART_COOKIE = "cartId";

export async function readCartId(): Promise<string | undefined> {
  return (await cookies()).get(CART_COOKIE)?.value;
}

/** The buyer's live cart, or undefined if none, expired or already checked out. */
export async function loadCart() {
  const cartId = await readCartId();
  if (!cartId) return undefined;
  try {
    return await getCart(cartId);
  } catch (e) {
    console.error("[cart] load failed", e);
    return undefined;
  }
}
