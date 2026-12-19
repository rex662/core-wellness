import { loadCart } from "@/lib/cart";
import { CartHydrator } from "./cart-hydrator";

/** Reads the cartId cookie on the server and hands the live cart to the client. */
export async function CartLoader() {
  const cart = await loadCart();
  return <CartHydrator cart={cart} />;
}
