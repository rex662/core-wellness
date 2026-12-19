"use client";

import { useCart } from "./cart-context";

export function CartButton() {
  const { cart, open } = useCart();
  const count = cart?.totalQuantity ?? 0;
  return (
    <button
      type="button"
      onClick={open}
      className="relative -mr-2 flex size-11 items-center justify-center rounded-full transition-colors hover:bg-surface"
      aria-label={count ? `Open bag, ${count} item${count === 1 ? "" : "s"}` : "Open bag"}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="size-5" aria-hidden>
        <path d="M6 7h12l-1 13H7L6 7Z" strokeLinejoin="round" />
        <path d="M9 7a3 3 0 0 1 6 0" />
      </svg>
      {count > 0 && (
        <span className="absolute top-1.5 right-1.5 flex min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[10px] leading-4 font-semibold text-canvas">
          {count}
        </span>
      )}
    </button>
  );
}
