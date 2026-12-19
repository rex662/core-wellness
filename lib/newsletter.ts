"use server";

export type NewsletterState = { ok: boolean; message: string } | undefined;

/**
 * Posts the email to NEWSLETTER_WEBHOOK_URL (e.g. a Klaviyo, Mailchimp or Shopify Flow endpoint).
 * Nothing is stored locally, so this stays portable across hosts.
 */
export async function subscribeToNewsletter(_: NewsletterState, form: FormData): Promise<NewsletterState> {
  const email = String(form.get("email") ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, message: "Please enter a valid email address." };

  const url = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!url) return { ok: false, message: "Sign-up isn’t connected yet. Please try again soon." };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source: "storefront" }),
    });
    if (!res.ok) throw new Error(String(res.status));
    return { ok: true, message: "Thank you. You’re on the list." };
  } catch (e) {
    console.error("[newsletter]", e);
    return { ok: false, message: "Something went wrong. Please try again." };
  }
}
