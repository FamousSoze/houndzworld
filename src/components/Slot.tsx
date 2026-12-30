import type { Item } from "@/content/placeholder";
import Link from "next/link";
import Cube from "./Cube";

const money = (n: number) => `£${n}`;

/** A product "save slot": item on a stage, name, drop number, stock line and price. */
export default function Slot({ item, tone = "red" }: { item: Item; tone?: "red" | "neutral" }) {
  const locked = item.state === "locked" || item.state === "reservable";
  const cls = [
    "slot",
    item.state === "new" ? "is-new" : "",
    locked ? "is-locked" : "",
    item.state === "soldout" ? "is-soldout" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const tag =
    item.state === "new" ? <span className="tag tag-new">NEW</span>
    : item.state === "low" ? <span className="tag tag-low">{item.stock} LEFT</span>
    : item.state === "soldout" ? <span className="tag tag-soldout">SOLD OUT</span>
    : locked ? <span className="tag tag-lock">LOCKED</span>
    : null;

  const stockLine =
    item.state === "low" ? `${item.stock} LEFT`
    : item.state === "soldout" ? "SOLD OUT"
    : item.state === "locked" ? item.release
    : item.state === "reservable" ? item.release
    : item.state === "new" ? "NEW IN" : "IN STOCK";

  return (
    <Link href={item.href ?? "#"} className={cls} aria-label={`${item.name}, ${item.brand}, ${item.drop ? item.drop + ", " : ""}${stockLine}${item.price ? `, ${money(item.price)}` : ""}`}>
      {tag}
      <div className="slot-stage">
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="slot-img" src={`${item.image}${item.image.includes("?") ? "&" : "?"}width=700`} alt="" loading="lazy" />
        ) : (
          <Cube tone={locked ? "silhouette" : tone} size="normal" still={item.state === "soldout"} />
        )}
      </div>
      <div className="slot-label">
        <div className="slot-name">{item.name}</div>
        <div className="slot-meta">
          <span>{item.drop ? `${item.drop} · ` : ""}{item.brand}</span>
          <span className="slot-price">{item.price ? money(item.price) : "TBC"}</span>
        </div>
        <div className="slot-meta"><span>{stockLine}</span></div>
        {item.state === "reservable" && item.reserved != null && item.target ? (
          <div className="slot-meter">
            <div className="meter-top"><span>{item.reserved} / {item.target} RESERVED</span></div>
            <div className="meter-bar"><div className="meter-fill" style={{ width: `${Math.round((item.reserved / item.target) * 100)}%` }} /></div>
          </div>
        ) : null}
      </div>
    </Link>
  );
}
