import type { Metadata } from "next";
import ShopGrid from "./ShopGrid";
import { ITEMS } from "@/content/placeholder";
import { getProducts, shopifyConfigured } from "@/lib/shopify";
import { toItem } from "@/lib/items";

export const metadata: Metadata = { title: "Shop | HOUNDZWORLD" };
export const revalidate = 60;

export default async function ShopPage() {
  let items = ITEMS;
  let live = false;
  if (shopifyConfigured()) {
    try {
      items = (await getProducts()).map(toItem);
      live = true;
    } catch (e) {
      console.error("shop load failed", e instanceof Error ? e.message : e);
    }
  }

  return (
    <>
      <div className="wrap page-head">
        <span className="eyebrow">ONLYROUGH · HOUNDZWORLD</span>
        <h1 className="display">Shop</h1>
        <p>{live ? "Live from the ONLYROUGH store. Checkout happens securely on Shopify." : "The shop could not load just now, so you are seeing placeholder items. Try again shortly."}</p>
      </div>
      <section className="stage-room" aria-label="Shop viewing room" style={{ marginTop: 28 }}>
        <div className="wrap">
          <h2 className="stage-title">Viewing room</h2>
          <p className="stage-sub">NEUTRAL GREY STAGE SO GARMENTS SHOW TRUE COLOUR</p>
          <ShopGrid items={items} />
        </div>
      </section>
    </>
  );
}
