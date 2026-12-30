"use client";

import { useState } from "react";
import Slot from "@/components/Slot";
import type { Item } from "@/content/placeholder";

const FILTERS = ["ALL", "ONLYROUGH", "HOUNDZWORLD", "NEW", "LOCKED", "ARCHIVE"] as const;
type Filter = (typeof FILTERS)[number];

export default function ShopGrid({ items }: { items: Item[] }) {
  const [filter, setFilter] = useState<Filter>("ALL");

  const shown = items.filter((i) => {
    const locked = i.state === "locked" || i.state === "reservable";
    switch (filter) {
      case "ONLYROUGH": return i.brand === "ONLYROUGH" && !i.archive;
      case "HOUNDZWORLD": return i.brand === "HOUNDZWORLD" && !i.archive;
      case "NEW": return i.state === "new";
      case "LOCKED": return locked;
      case "ARCHIVE": return !!i.archive;
      default: return !i.archive;
    }
  });

  return (
    <>
      <div className="filters" role="group" aria-label="Filter items">
        {FILTERS.map((f) => (
          <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="slots">
        {shown.length ? shown.map((i) => <Slot key={i.id} item={i} tone="neutral" />) : (
          <p className="empty-state">NOTHING HERE YET</p>
        )}
      </div>
    </>
  );
}
