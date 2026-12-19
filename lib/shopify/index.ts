import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import {
  addToCartMutation,
  createCartMutation,
  getCartQuery,
  getCollectionProductsQuery,
  getCollectionQuery,
  getCollectionsQuery,
  getProductQuery,
  getProductsQuery,
  removeFromCartMutation,
  updateCartLinesMutation,
} from "./queries";
import type {
  Cart,
  Collection,
  Connection,
  Product,
  ShopifyCart,
  ShopifyProduct,
  UserError,
} from "./types";

export const TAGS = {
  products: "products",
  collections: "collections",
  cart: "cart",
} as const;

/**
 * Config comes only from standard env vars, so this runs the same on
 * Vercel, Cloudflare (OpenNext) or a plain Node server.
 * With no store configured, it falls back to Shopify's public mock.shop
 * demo API so the app is usable before your store exists.
 */
const domain = process.env.SHOPIFY_STORE_DOMAIN?.replace(/^https?:\/\//, "").replace(/\/$/, "");
const apiVersion = process.env.SHOPIFY_API_VERSION || "2026-10";
const publicToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const privateToken = process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN;

export const isDemoStore = !domain;
const endpoint = domain
  ? `https://${domain}/api/${apiVersion}/graphql.json`
  : "https://mock.shop/api";

export class ShopifyError extends Error {
  constructor(message: string, readonly details?: unknown) {
    super(message);
    this.name = "ShopifyError";
  }
}

type FetchOptions = {
  query: string;
  variables?: Record<string, unknown>;
  /** Buyer IP, forwarded when using a private token (helps Shopify bot protection). */
  buyerIp?: string;
};

export async function shopifyFetch<T>({ query, variables, buyerIp }: FetchOptions): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (privateToken) {
    headers["Shopify-Storefront-Private-Token"] = privateToken;
    if (buyerIp) headers["Shopify-Storefront-Buyer-IP"] = buyerIp;
  } else if (publicToken) {
    headers["X-Shopify-Storefront-Access-Token"] = publicToken;
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify({ query, variables }),
    // Caching is handled by "use cache" on the functions below, never by fetch itself.
    cache: "no-store",
  });

  const body = (await res.json().catch(() => null)) as { data?: T; errors?: unknown[] } | null;

  if (!res.ok || !body || body.errors?.length) {
    throw new ShopifyError(`Shopify request failed (${res.status})`, body?.errors ?? body);
  }
  return body.data as T;
}

/* ---------- reshaping ---------- */

const flatten = <T>(c: Connection<T> | undefined | null): T[] => c?.edges.map((e) => e.node) ?? [];

function reshapeProduct(p: ShopifyProduct | null | undefined): Product | undefined {
  if (!p) return undefined;
  return {
    ...p,
    images: flatten(p.images),
    variants: flatten(p.variants).map((v) => ({
      ...v,
      sellingPlanAllocations: flatten(v.sellingPlanAllocations),
    })),
    sellingPlanGroups: flatten(p.sellingPlanGroups).map((g) => ({
      name: g.name,
      sellingPlans: flatten(g.sellingPlans),
    })),
  };
}

const reshapeProducts = (ps: Connection<ShopifyProduct>) =>
  flatten(ps).map(reshapeProduct).filter((p): p is Product => Boolean(p));

function reshapeCart(cart: ShopifyCart | null | undefined): Cart | undefined {
  if (!cart) return undefined;
  return { ...cart, lines: flatten(cart.lines) };
}

function assertNoUserErrors(errors: UserError[] | undefined) {
  if (errors?.length) throw new ShopifyError(errors.map((e) => e.message).join("; "), errors);
}

/* ---------- catalog (cached, revalidated by tag) ---------- */

export async function getProduct(handle: string): Promise<Product | undefined> {
  "use cache";
  cacheTag(TAGS.products, `product:${handle}`);
  cacheLife("days");
  const data = await shopifyFetch<{ product: ShopifyProduct | null }>({
    query: getProductQuery,
    variables: { handle },
  });
  return reshapeProduct(data.product);
}

export type ProductSort = "BEST_SELLING" | "CREATED_AT" | "PRICE" | "TITLE" | "RELEVANCE";

export async function getProducts({
  first = 24,
  sortKey = "BEST_SELLING",
  reverse = false,
  query,
}: { first?: number; sortKey?: ProductSort; reverse?: boolean; query?: string } = {}): Promise<Product[]> {
  "use cache";
  cacheTag(TAGS.products);
  cacheLife("days");
  const data = await shopifyFetch<{ products: Connection<ShopifyProduct> }>({
    query: getProductsQuery,
    variables: { first, sortKey, reverse, query },
  });
  return reshapeProducts(data.products);
}

export async function getCollection(handle: string): Promise<Collection | undefined> {
  "use cache";
  cacheTag(TAGS.collections, `collection:${handle}`);
  cacheLife("days");
  const data = await shopifyFetch<{ collection: Collection | null }>({
    query: getCollectionQuery,
    variables: { handle },
  });
  return data.collection ?? undefined;
}

export async function getCollections(): Promise<Collection[]> {
  "use cache";
  cacheTag(TAGS.collections);
  cacheLife("days");
  const data = await shopifyFetch<{ collections: Connection<Collection> }>({
    query: getCollectionsQuery,
  });
  return flatten(data.collections).filter((c) => !c.handle.startsWith("hidden-"));
}

export async function getCollectionProducts(
  handle: string,
  { first = 24 }: { first?: number } = {},
): Promise<Product[]> {
  "use cache";
  cacheTag(TAGS.collections, TAGS.products, `collection:${handle}`);
  cacheLife("days");
  const data = await shopifyFetch<{ collection: { products: Connection<ShopifyProduct> } | null }>({
    query: getCollectionProductsQuery,
    variables: { handle, first },
  });
  return data.collection ? reshapeProducts(data.collection.products) : [];
}

/* ---------- cart (never cached: per-buyer, always fresh) ---------- */

export type CartLineInput = { merchandiseId: string; quantity: number; sellingPlanId?: string };

export async function getCart(cartId: string): Promise<Cart | undefined> {
  const data = await shopifyFetch<{ cart: ShopifyCart | null }>({
    query: getCartQuery,
    variables: { cartId },
  });
  // Shopify returns null for carts that were completed (checked out) or expired.
  return reshapeCart(data.cart);
}

export async function createCart(lines: CartLineInput[] = []): Promise<Cart> {
  const data = await shopifyFetch<{ cartCreate: { cart: ShopifyCart; userErrors: UserError[] } }>({
    query: createCartMutation,
    variables: { lines },
  });
  assertNoUserErrors(data.cartCreate.userErrors);
  return reshapeCart(data.cartCreate.cart)!;
}

export async function addToCart(cartId: string, lines: CartLineInput[]): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesAdd: { cart: ShopifyCart; userErrors: UserError[] } }>({
    query: addToCartMutation,
    variables: { cartId, lines },
  });
  assertNoUserErrors(data.cartLinesAdd.userErrors);
  return reshapeCart(data.cartLinesAdd.cart)!;
}

export async function updateCartLines(
  cartId: string,
  lines: Array<{ id: string; quantity: number }>,
): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesUpdate: { cart: ShopifyCart; userErrors: UserError[] } }>({
    query: updateCartLinesMutation,
    variables: { cartId, lines },
  });
  assertNoUserErrors(data.cartLinesUpdate.userErrors);
  return reshapeCart(data.cartLinesUpdate.cart)!;
}

export async function removeFromCart(cartId: string, lineIds: string[]): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesRemove: { cart: ShopifyCart; userErrors: UserError[] } }>({
    query: removeFromCartMutation,
    variables: { cartId, lineIds },
  });
  assertNoUserErrors(data.cartLinesRemove.userErrors);
  return reshapeCart(data.cartLinesRemove.cart)!;
}

export type ShopPolicy = { title: string; body: string; url: string };
type PolicyField = "privacyPolicy" | "refundPolicy" | "shippingPolicy" | "termsOfService";

/** A legal policy as written in Shopify admin (Settings → Policies). Policies have no webhook, so they refresh daily. */
export async function getShopPolicy(field: PolicyField): Promise<ShopPolicy | undefined> {
  "use cache";
  cacheTag("policies");
  cacheLife("days");
  const data = await shopifyFetch<{ shop: Partial<Record<PolicyField, ShopPolicy | null>> }>({
    query: `query ShopPolicy { shop { ${field} { title body url } } }`,
  });
  return data.shop[field] ?? undefined;
}
