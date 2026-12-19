import { revalidateTag } from "next/cache";
import { TAGS } from "@/lib/shopify";

/**
 * Shopify webhook target: Settings → Notifications → Webhooks in the Shopify admin.
 * Subscribe products/* and collections/* to https://YOUR_DOMAIN/api/revalidate
 * and put the signing key Shopify shows there in SHOPIFY_WEBHOOK_SECRET.
 * Uses Web Crypto only, so it runs on Node, Vercel and Cloudflare alike.
 */
export async function POST(request: Request) {
  const secret = process.env.SHOPIFY_WEBHOOK_SECRET;
  if (!secret) return Response.json({ error: "Webhook secret not configured" }, { status: 500 });

  const body = await request.text();
  const signature = request.headers.get("x-shopify-hmac-sha256") ?? "";
  if (!(await verifyHmac(body, signature, secret))) {
    return Response.json({ error: "Invalid signature" }, { status: 401 });
  }

  const topic = request.headers.get("x-shopify-topic") ?? "";
  const tags: string[] = [];
  if (topic.startsWith("products/")) tags.push(TAGS.products);
  if (topic.startsWith("collections/")) tags.push(TAGS.collections);
  if (topic.startsWith("inventory_levels/")) tags.push(TAGS.products);

  for (const tag of tags) revalidateTag(tag, "max");
  return Response.json({ revalidated: tags, now: Date.now() });
}

async function verifyHmac(body: string, signature: string, secret: string) {
  if (!signature) return false;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "verify",
  ]);
  let sigBytes: Uint8Array<ArrayBuffer>;
  try {
    sigBytes = Uint8Array.from(atob(signature), (c) => c.charCodeAt(0));
  } catch {
    return false;
  }
  // crypto.subtle.verify compares in constant time.
  return crypto.subtle.verify("HMAC", key, sigBytes, enc.encode(body));
}
