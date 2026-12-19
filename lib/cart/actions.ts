"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Cart } from "@/lib/shopify/types";
import {
  addToCart,
  createCart,
  removeFromCart,
  updateCartLines,
} from "@/lib/shopify";
import { CART_COOKIE, loadCart, readCartId } from "./index";


async function setCartCookie(cartId: string) {
  (await cookies()).set(CART_COOKIE, cartId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14, // Shopify carts live ~10 days of inactivity
  });
}

export type CartActionResult = { cart?: Cart; error?: string };

export type AddLineInput = { merchandiseId: string; quantity?: number; sellingPlanId?: string };

export async function addItem(input: AddLineInput | AddLineInput[]): Promise<CartActionResult> {
  const lines = (Array.isArray(input) ? input : [input]).slice(0, 10).map((l) => ({
    merchandiseId: l.merchandiseId,
    quantity: Math.max(1, Math.min(99, l.quantity ?? 1)),
    ...(l.sellingPlanId ? { sellingPlanId: l.sellingPlanId } : {}),
  }));
  try {
    const existing = await loadCart();
    if (existing) return { cart: await addToCart(existing.id, lines) };
    const cart = await createCart(lines);
    await setCartCookie(cart.id);
    return { cart };
  } catch (e) {
    console.error("[cart] add failed", e);
    return { error: "Couldn't add that to your bag. Please try again." };
  }
}

export async function updateItemQuantity(lineId: string, quantity: number): Promise<CartActionResult> {
  const cartId = await readCartId();
  if (!cartId) return { error: "Your bag has expired. Please refresh." };
  try {
    const cart =
      quantity <= 0
        ? await removeFromCart(cartId, [lineId])
        : await updateCartLines(cartId, [{ id: lineId, quantity: Math.min(99, quantity) }]);
    return { cart };
  } catch (e) {
    console.error("[cart] update failed", e);
    return { error: "Couldn't update your bag. Please try again." };
  }
}

export async function removeItem(lineId: string): Promise<CartActionResult> {
  return updateItemQuantity(lineId, 0);
}

/** Sends the buyer to Shopify's hosted checkout. Payments, tax and orders stay on Shopify. */
export async function checkout() {
  const cart = await loadCart();
  if (!cart || cart.totalQuantity === 0) redirect("/shop");
  redirect(cart.checkoutUrl);
}
