"use client";

import { useActionState } from "react";
import { subscribeToNewsletter, type NewsletterState } from "@/lib/newsletter";

export function Newsletter({
  tone = "paper",
  body = "New articles, product releases and notes from Melbourne.",
}: {
  tone?: "paper" | "rose";
  body?: string;
}) {
  const [state, action, pending] = useActionState<NewsletterState, FormData>(subscribeToNewsletter, undefined);
  return (
    <section className={tone === "rose" ? "bg-rose" : "bg-paper"}>
      <div className="page page-x flex flex-col gap-10 py-20 xl:flex-row xl:items-center xl:gap-[100px] xl:py-[96px]">
        <div className="flex flex-1 flex-col gap-[10px]">
          <h2 className="type-h2">
            Join the <em className="italic">ritual</em>
          </h2>
          <p className="type-body">{body}</p>
        </div>
        <form action={action} className="flex flex-1 flex-col gap-[14px]">
          <div className="flex items-center gap-3 border-b border-charcoal pb-[14px]">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Email address"
              className="type-body min-w-0 flex-1 bg-transparent placeholder:text-charcoal/60 focus:outline-none"
            />
            <button type="submit" disabled={pending} className="type-action whitespace-pre disabled:opacity-50">
              {pending ? "SENDING…" : "SUBSCRIBE   →"}
            </button>
          </div>
          {state?.message && (
            <p role="status" className={`type-caption ${state.ok ? "" : "text-red"}`}>
              {state.message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
