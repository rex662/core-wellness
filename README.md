# Core Wellness storefront

Headless storefront: Next.js (App Router, TypeScript, Tailwind v4) on the Shopify Storefront API.
Checkout happens on Shopify's hosted checkout, so payments, tax and orders stay on Shopify.

## Run it

```bash
cp .env.example .env.local   # fill in your store, or leave empty to use the mock.shop demo store
npm install
npm run dev                  # http://localhost:3000
```

## How it fits together

| Area | Where |
| --- | --- |
| Shopify GraphQL client, queries, types | `lib/shopify/` (`server-only`, tokens never reach the browser) |
| Cart server actions (cookie-backed `cartId`) | `lib/cart/actions.ts` |
| Cart UI state, optimistic quantity updates | `components/cart/` |
| Design tokens (colors, type, radii, motion) | `app/globals.css` `@theme` block |
| Webhook → cache invalidation | `app/api/revalidate/route.ts` |

**Caching.** Catalog reads use `"use cache"` + `cacheTag("products" | "collections")` + `cacheLife("days")`
(Next 16 Cache Components). Product or collection changes in Shopify call the webhook, which runs
`revalidateTag(tag, "max")`. The cart is never cached.

**Cart.** An httpOnly `cartId` cookie points to a Shopify cart. Server actions create the cart and add,
update or remove lines through the Cart API, then the checkout button redirects to `cart.checkoutUrl`.
Expired or completed carts are detected and replaced automatically.

**Subscriptions.** If a product has selling plans (e.g. from a subscription app), the product page shows
a "Subscribe & save" option and sends `sellingPlanId` with the cart line.

## Shopify setup

1. Install the **Headless** sales channel, create a storefront, and enable Storefront API permissions
   for products, collections and checkouts/carts.
2. Copy the public token (and optionally the private token) into `.env.local`.
3. Publish products to the Headless channel.
4. Optional: Settings → Notifications → Webhooks, add `products/create|update|delete` and
   `collections/create|update|delete` pointing at `https://YOUR_DOMAIN/api/revalidate`, and put the
   signing key in `SHOPIFY_WEBHOOK_SECRET`.

## Deploy

No host-specific SDKs are used; config is plain `process.env`.

- **Vercel:** import the repo and add the env vars.
- **Cloudflare Workers:** use [OpenNext for Cloudflare](https://opennext.js.org/cloudflare) (`@opennextjs/cloudflare`).
- **Node VPS / Docker:** `npm run build` then `node .next/standalone/server.js`, after copying
  `.next/static` to `.next/standalone/.next/static` and `public` to `.next/standalone/public`.
  Note the default Next cache is in-memory per process; for multiple instances configure a shared
  `cacheHandlers` entry (e.g. Redis).
