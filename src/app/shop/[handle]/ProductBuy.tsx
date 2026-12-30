"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";

type V = { id: string; title: string; available: boolean };

export default function ProductBuy({ optionName, variants }: { optionName: string; variants: V[] }) {
  const { add, busy, error } = useCart();
  const single = variants.length === 1;
  const firstAvailable = variants.find((v) => v.available)?.id ?? null;
  const [selected, setSelected] = useState<string | null>(single ? firstAvailable : null);
  const [added, setAdded] = useState(false);
  const [needSize, setNeedSize] = useState(false);

  const nothingLeft = firstAvailable === null;

  async function onAdd() {
    if (!selected) { setNeedSize(true); return; }
    setNeedSize(false);
    setAdded(false);
    const ok = await add(selected);
    if (ok) setAdded(true);
  }

  return (
    <div>
      {!single ? (
        <fieldset className="size-fieldset">
          <legend className="size-legend">{optionName.toUpperCase()}</legend>
          <div className="size-row">
            {variants.map((v) => (
              <button
                key={v.id}
                type="button"
                className="size-chip"
                aria-pressed={selected === v.id}
                disabled={!v.available}
                onClick={() => { setSelected(v.id); setNeedSize(false); setAdded(false); }}
              >
                {v.title}
                {!v.available ? <span className="size-sold">SOLD OUT</span> : null}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      <button type="button" className="btn btn-primary buy-btn" onClick={onAdd} disabled={busy || nothingLeft}>
        {nothingLeft ? "SOLD OUT" : busy ? "ADDING…" : "ADD TO BASKET"}
      </button>

      <p className="buy-status" role="status" aria-live="polite">
        {needSize ? `PICK A ${optionName.toUpperCase()} FIRST` : null}
        {error ? error : null}
        {added && !error ? (<>ADDED. <Link href="/basket">VIEW BASKET →</Link></>) : null}
      </p>
    </div>
  );
}
