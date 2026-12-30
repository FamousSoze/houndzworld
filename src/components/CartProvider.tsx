"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type CartLine = { id: string; quantity: number; variantTitle: string; price: number; title: string; handle: string; image: string | null };
export type Cart = { id: string; checkoutUrl: string; count: number; subtotal: number; lines: CartLine[] };

type Ctx = {
  cart: Cart | null;
  ready: boolean;
  busy: boolean;
  error: string | null;
  add: (variantId: string) => Promise<boolean>;
  setQuantity: (lineId: string, quantity: number) => Promise<void>;
  remove: (lineId: string) => Promise<void>;
};

const CartContext = createContext<Ctx | null>(null);

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const call = useCallback(async (payload: Record<string, unknown>) => {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/cart", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const json = await res.json();
      if (!res.ok) { setError(json.error ?? "Something went wrong."); return false; }
      setCart(json.cart ?? null);
      return true;
    } catch {
      setError("You appear to be offline. Try again.");
      return false;
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    call({ action: "get" }).finally(() => setReady(true));
  }, [call]);

  const value = useMemo<Ctx>(() => ({
    cart, ready, busy, error,
    add: (variantId) => call({ action: "add", variantId, quantity: 1 }),
    setQuantity: async (lineId, quantity) => { await call({ action: "update", lineId, quantity }); },
    remove: async (lineId) => { await call({ action: "remove", lineId }); },
  }), [cart, ready, busy, error, call]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
