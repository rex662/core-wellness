"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { Icon } from "@/components/ui/icon";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { bag } from "@/lib/content";
import { checkout } from "@/lib/cart/actions";
import { formatMoney } from "@/lib/format";
import { useCart } from "./cart-context";

/** Cart drawer (filled / empty / error), 480px on desktop, full width on mobile. */
export function CartDrawer() {
  const { cart, isOpen, close, setQuantity, isPending, error } = useCart();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (isOpen && !d.open) d.showModal();
    if (!isOpen && d.open) d.close();
  }, [isOpen]);

  const lines = cart?.lines ?? [];
  const count = cart?.totalQuantity ?? 0;
  const firstOneTime = lines.find((l) => !l.sellingPlanAllocation);

  return (
    <dialog
      ref={ref}
      onClose={close}
      onClick={(e) => e.target === ref.current && close()}
      aria-label="Your bag"
      className="drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[480px] bg-white p-0 text-charcoal"
    >
      <div className="flex h-full flex-col">
        <header className="flex flex-col gap-6 px-5 pt-6 md:px-9 md:pt-[34px]">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-[14px]">
              <span className="font-serif text-[44px] leading-[46px] tracking-[-0.02em]">Your bag</span>
              <span className="type-label text-grey">({count})</span>
            </h2>
            <button type="button" onClick={close} className="p-[6px]" aria-label="Close bag">
              <Icon name="close" />
            </button>
          </div>
          <div className="h-px bg-line" />
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-[26px] px-5 pt-7 pb-[112px] md:px-9">
            <div className="relative size-[220px]">
              <Image src="/images/journal-small-habit.jpg" alt="" fill sizes="220px" className="object-cover" />
            </div>
            <div className="flex flex-col items-center gap-3 text-center">
              <p className="type-h3">Your bag is empty.</p>
              <p className="type-label text-grey">Start with a week or a full ritual.</p>
            </div>
            <Link href="/shop" onClick={close} className="btn btn-primary w-full">
              Shop the collection
            </Link>
          </div>
        ) : (
          <>
            <div className="flex flex-1 flex-col gap-[26px] overflow-y-auto px-5 py-7 md:px-9" aria-busy={isPending}>
              <div className="flex flex-col gap-[14px]">
                <p className="type-label flex items-center gap-[10px]">
                  <Icon name="truck" size={22} />
                  {bag.freeShipping}
                </p>
                <div className="h-[3px] bg-gold" />
              </div>

              <ul className="flex flex-col gap-[26px]">
                {lines.map((line) => {
                  const options = line.merchandise.selectedOptions.filter((o) => o.value !== "Default Title");
                  return (
                    <li key={line.id} className="flex gap-4 border-b border-line pb-[26px]">
                      <div className="relative h-[112px] w-[88px] shrink-0 bg-paper">
                        {line.merchandise.image && (
                          <Image
                            src={line.merchandise.image.url}
                            alt={line.merchandise.image.altText ?? line.merchandise.product.title}
                            fill
                            sizes="88px"
                            className="object-cover"
                          />
                        )}
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <div className="type-label flex gap-3">
                          <Link
                            href={`/products/${line.merchandise.product.handle}`}
                            onClick={close}
                            className="flex-1 hover:underline"
                          >
                            {line.merchandise.product.title}
                          </Link>
                          <span className="whitespace-nowrap">{formatMoney(line.cost.totalAmount)}</span>
                        </div>
                        <p className="type-caption text-grey">
                          {[line.sellingPlanAllocation?.sellingPlan.name ?? "One-time purchase", ...options.map((o) => o.value)].join(" · ")}
                        </p>
                        <div className="flex items-center justify-between">
                          <QuantityStepper
                            value={line.quantity}
                            min={1}
                            onChange={(q) => setQuantity(line.id, q)}
                            label={`Quantity for ${line.merchandise.product.title}`}
                          />
                          <button
                            type="button"
                            onClick={() => setQuantity(line.id, 0)}
                            className="type-caption text-red hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {error && (
                <div role="alert" className="flex flex-col gap-2 bg-paper p-[18px]">
                  <p className="type-label flex items-center gap-2 text-red">
                    <Icon name="alert" size={20} />
                    Quantity not updated
                  </p>
                  <p className="type-caption">{error}</p>
                </div>
              )}

              {firstOneTime && !error && (
                <div className="flex flex-col gap-[10px] bg-rose px-[22px] py-6">
                  <p className="type-h3 italic">{bag.subscriptionOffer.title}</p>
                  <p className="type-caption">{bag.subscriptionOffer.body}</p>
                  <Link
                    href={`/products/${firstOneTime.merchandise.product.handle}`}
                    onClick={close}
                    className="type-action flex items-center gap-[10px] self-start py-1"
                  >
                    Subscribe &amp; save
                    <Icon name="arrow" size={18} />
                  </Link>
                </div>
              )}
            </div>

            <footer className="flex flex-col gap-5 px-5 pb-[max(2rem,env(safe-area-inset-bottom))] md:px-9 md:pb-[34px]">
              <div className="h-px bg-line" />
              <dl className="flex flex-col gap-2">
                <div className="type-h3 flex justify-between">
                  <dt>Subtotal</dt>
                  <dd>{cart && formatMoney(cart.cost.subtotalAmount, { fixed: true })}</dd>
                </div>
                <div className="type-caption flex justify-between">
                  <dt>Shipping</dt>
                  <dd>{bag.shippingValue}</dd>
                </div>
                <div className="type-caption flex justify-between text-grey">
                  <dt>Currency</dt>
                  <dd>{cart?.cost.subtotalAmount.currencyCode}</dd>
                </div>
              </dl>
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

function CheckoutButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={disabled || pending} className="btn btn-primary w-full">
      {pending ? "Redirecting…" : "Checkout"}
    </button>
  );
}
