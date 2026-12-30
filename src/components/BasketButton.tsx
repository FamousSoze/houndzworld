"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function BasketButton() {
  const { cart } = useCart();
  const n = cart?.count ?? 0;
  return (
    <Link href="/basket" className="chip" aria-label={`Basket, ${n} ${n === 1 ? "item" : "items"}`}>
      <span className="only-desktop">BASKET {n}</span>
      <span className="only-phone">BAG {n}</span>
    </Link>
  );
}
