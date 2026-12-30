"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";

const money = (n: number) => `£${n.toFixed(2)}`;
const sized = (url: string) => `${url}${url.includes("?") ? "&" : "?"}width=220`;

export default function BasketPage() {
  const { cart, ready, busy, error, setQuantity, remove } = useCart();
  const lines = cart?.lines ?? [];

  return (
    <div className="wrap basket">
      <div className="page-head">
        <span className="eyebrow">YOUR ORDER</span>
        <h1 className="display">Basket</h1>
      </div>

      {!ready ? <p className="basket-empty">LOADING…</p> : null}
      {ready && lines.length === 0 ? (
        <div className="basket-empty">
          <p>YOUR BASKET IS EMPTY</p>
          <Link href="/shop" className="btn btn-primary">GO TO SHOP</Link>
        </div>
      ) : null}

      {lines.length > 0 ? (
        <div className="basket-grid">
          <ul className="basket-lines">
            {lines.map((l) => (
              <li key={l.id} className="basket-line">
                {l.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={sized(l.image)} alt="" width={88} height={88} />
                ) : <div className="basket-noimg" aria-hidden="true" />}
                <div className="basket-info">
                  <Link href={`/shop/${l.handle}`} className="basket-name">{l.title}</Link>
                  {l.variantTitle !== "Default Title" ? <span className="basket-var">{l.variantTitle}</span> : null}
                  <span className="basket-price">{money(l.price)}</span>
                </div>
                <div className="qty" role="group" aria-label={`Quantity for ${l.title}`}>
                  <button type="button" className="chip" disabled={busy} aria-label="Decrease quantity" onClick={() => setQuantity(l.id, l.quantity - 1)}>−</button>
                  <span className="qty-n" aria-live="polite">{l.quantity}</span>
                  <button type="button" className="chip" disabled={busy || l.quantity >= 10} aria-label="Increase quantity" onClick={() => setQuantity(l.id, l.quantity + 1)}>+</button>
                </div>
                <button type="button" className="basket-remove" disabled={busy} onClick={() => remove(l.id)}>REMOVE</button>
              </li>
            ))}
          </ul>
          <aside className="basket-summary" aria-label="Order summary">
            <div className="sum-row"><span>SUBTOTAL</span><strong>{money(cart!.subtotal)}</strong></div>
            <p className="sum-note">SHIPPING AND ANY DISCOUNT CODES ARE ADDED AT CHECKOUT. UK DELIVERY ONLY.</p>
            <a className="btn btn-primary" href={cart!.checkoutUrl}>CHECKOUT</a>
            <p className="buy-status" role="status" aria-live="polite">{error}</p>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
