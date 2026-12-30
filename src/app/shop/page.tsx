import type { Metadata } from "next";
import ShopGrid from "./ShopGrid";

export const metadata: Metadata = { title: "Shop | HOUNDZWORLD" };

export default function ShopPage() {
  return (
    <>
      <div className="wrap page-head">
        <span className="eyebrow">ONLYROUGH · HOUNDZWORLD</span>
        <h1 className="display">Shop</h1>
        <p>Placeholder items showing every state: new, low stock, locked, reservable and sold out. Real products arrive in Phase 2.</p>
      </div>
      <section className="stage-room" aria-label="Shop viewing room" style={{ marginTop: 28 }}>
        <div className="wrap">
          <h2 className="stage-title">Viewing room</h2>
          <p className="stage-sub">NEUTRAL GREY STAGE SO GARMENTS SHOW TRUE COLOUR</p>
          <ShopGrid />
        </div>
      </section>
    </>
  );
}
