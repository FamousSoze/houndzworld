import type { Item } from "@/content/placeholder";
import type { ShopProduct } from "./shopify";

const NEW_DAYS = 21;
const LOW_STOCK = 5;

/** Turn a Shopify product into the tile model the shop grid already uses.
 *  Optional product tags: `drop-03`, `brand-houndzworld`, `archive`. */
export function toItem(p: ShopProduct): Item {
  const tag = (re: RegExp) => p.tags.map((t) => t.toLowerCase()).find((t) => re.test(t));
  const dropTag = tag(/^drop[-: ]?\d+$/);
  const drop = dropTag ? `DROP ${dropTag.replace(/\D/g, "").padStart(2, "0")}` : "";
  const brand = tag(/^brand[-: ]?houndzworld$/) || p.vendor.toUpperCase().includes("HOUNDZWORLD") ? "HOUNDZWORLD" : "ONLYROUGH";
  const ageDays = (Date.now() - new Date(p.createdAt).getTime()) / 86_400_000;

  let state: Item["state"] = "available";
  let stock: number | undefined;
  if (!p.available) state = "soldout";
  else if (ageDays <= NEW_DAYS) state = "new";
  else if (p.totalInventory !== null && p.totalInventory <= LOW_STOCK) { state = "low"; stock = p.totalInventory; }

  return {
    id: p.id,
    name: p.title,
    brand,
    drop,
    price: p.price,
    state,
    stock,
    archive: Boolean(tag(/^archive$/)),
    href: `/shop/${p.handle}`,
    image: p.images[0]?.url,
  };
}
