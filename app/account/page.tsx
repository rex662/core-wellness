import { notFound, redirect } from "next/navigation";

/**
 * Accounts live on Shopify's hosted customer accounts (orders, subscriptions, addresses).
 * Set SHOPIFY_ACCOUNT_URL to https://shopify.com/<shop-id>/account (Settings → Customer accounts).
 */
export default function AccountPage() {
  const url = process.env.SHOPIFY_ACCOUNT_URL;
  if (!url) notFound();
  redirect(url);
}
