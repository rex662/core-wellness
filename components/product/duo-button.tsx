"use client";

import { useTransition } from "react";
import { useCart } from "@/components/cart/cart-context";

export function DuoButton({ variantIds, label }: { variantIds: string[]; label: string }) {
  const { add } = useCart();
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => start(async () => void (await add(variantIds.map((merchandiseId) => ({ merchandiseId })))))}
      className="btn btn-primary self-start md:w-[246px]"
    >
      {pending ? "Adding…" : label}
    </button>
  );
}
