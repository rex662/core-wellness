"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { checkout } from "@/lib/cart/actions";
import { formatMoney } from "@/lib/format";
import { useCart } from "./cart-context";

export function CartDrawer() {
  const { cart, isOpen, close, setQuantity, isPending, error } = useCart();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const lines = cart?.lines ?? [];

  return (
    <dialog
      ref={ref}
      onClose={close}
      onClick={(e) => e.target === ref.current && close()}
      aria-label="Your bag"
      className="cart-drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md bg-canvas p-0 text-ink backdrop:bg-black/30 backdrop:backdrop-blur-sm"
    >
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between px-6 pt-6 pb-4">
          <h2 className="text-xl font-semibold tracking-tight">Your bag</h2>
          <button
            type="button"
            onClick={close}
            className="flex size-10 items-center justify-center rounded-full hover:bg-surface"
            aria-label="Close bag"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-ink-muted">Your bag is empty.</p>
            <Link href="/shop" onClick={close} className="btn btn-secondary">
              Browse products
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6" aria-busy={isPending}>
              {lines.map((line) => {
                const options = line.merchandise.selectedOptions.filter((o) => o.value !== "Default Title");
                return (
                  <li key={line.id} className="flex gap-4 py-5">
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-surface">
                      {line.merchandise.image && (
                        <Image
                          src={line.merchandise.image.url}
                          alt={line.merchandise.image.altText ?? line.merchandise.product.title}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex justify-between gap-3">
                        <Link
                          href={`/products/${line.merchandise.product.handle}`}
                          onClick={close}
                          className="truncate font-medium hover:underline"
                        >
                          {line.merchandise.product.title}
                        </Link>
                        <span className="shrink-0 tabular-nums">{formatMoney(line.cost.totalAmount)}</span>
                      </div>
                      {options.length > 0 && (
                        <p className="text-sm text-ink-muted">{options.map((o) => o.value).join(" · ")}</p>
                      )}
                      {line.sellingPlanAllocation && (
                        <p className="text-sm text-success">{line.sellingPlanAllocation.sellingPlan.name}</p>
                      )}
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center rounded-full border border-line">
                          <QtyButton label="Decrease quantity" onClick={() => setQuantity(line.id, line.quantity - 1)}>
                            −
                          </QtyButton>
                          <span className="w-6 text-center text-sm tabular-nums" aria-live="polite">
                            {line.quantity}
                          </span>
                          <QtyButton label="Increase quantity" onClick={() => setQuantity(line.id, line.quantity + 1)}>
                            +
                          </QtyButton>
                        </div>
                        <button
                          type="button"
                          onClick={() => setQuantity(line.id, 0)}
                          className="text-sm text-ink-muted hover:text-ink"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <footer className="border-t border-line px-6 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              {error && (
                <p role="alert" className="mb-3 text-sm text-danger">
                  {error}
                </p>
              )}
              <div className="mb-1 flex justify-between font-medium">
                <span>Subtotal</span>
                <span className="tabular-nums">{cart && formatMoney(cart.cost.subtotalAmount)}</span>
              </div>
              <p className="mb-4 text-sm text-ink-muted">Shipping and taxes calculated at checkout.</p>
              <form action={checkout}>
                <CheckoutButton disabled={isPending} />
              </form>
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}

function QtyButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex size-8 items-center justify-center rounded-full text-lg hover:bg-surface"
    >
      {children}
    </button>
  );
}

function CheckoutButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={disabled || pending} className="btn btn-primary w-full">
      {pending ? "Redirecting…" : "Check out"}
    </button>
  );
}
