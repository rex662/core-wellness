"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useOptimistic,
  useState,
  useTransition,
  type ReactNode,
} from "react";
import { addItem, updateItemQuantity } from "@/lib/cart/actions";
import type { Cart } from "@/lib/shopify/types";

type CartContextValue = {
  cart: Cart | undefined;
  isOpen: boolean;
  isPending: boolean;
  error: string | undefined;
  open: () => void;
  close: () => void;
  hydrate: (cart: Cart | undefined) => void;
  add: (input: { merchandiseId: string; quantity?: number; sellingPlanId?: string }) => Promise<boolean>;
  setQuantity: (lineId: string, quantity: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

type OptimisticAction = { lineId: string; quantity: number };

function applyQuantity(cart: Cart | undefined, { lineId, quantity }: OptimisticAction) {
  if (!cart) return cart;
  const lines = cart.lines
    .map((l) => (l.id === lineId ? { ...l, quantity } : l))
    .filter((l) => l.quantity > 0);
  return { ...cart, lines, totalQuantity: lines.reduce((n, l) => n + l.quantity, 0) };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | undefined>();
  const [optimisticCart, applyOptimistic] = useOptimistic(cart, applyQuantity);
  const [isOpen, setOpen] = useState(false);
  const [error, setError] = useState<string>();
  const [isPending, startTransition] = useTransition();

  const hydrate = useCallback((c: Cart | undefined) => setCart(c), []);

  const add = useCallback<CartContextValue["add"]>(async (input) => {
    setError(undefined);
    const result = await addItem(input);
    if (result.error || !result.cart) {
      setError(result.error ?? "Something went wrong.");
      return false;
    }
    setCart(result.cart);
    setOpen(true);
    return true;
  }, []);

  const setQuantity = useCallback(
    (lineId: string, quantity: number) => {
      setError(undefined);
      startTransition(async () => {
        applyOptimistic({ lineId, quantity });
        const result = await updateItemQuantity(lineId, quantity);
        if (result.cart) setCart(result.cart);
        else setError(result.error);
      });
    },
    [applyOptimistic],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      cart: optimisticCart,
      isOpen,
      isPending,
      error,
      open: () => setOpen(true),
      close: () => setOpen(false),
      hydrate,
      add,
      setQuantity,
    }),
    [optimisticCart, isOpen, isPending, error, hydrate, add, setQuantity],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
