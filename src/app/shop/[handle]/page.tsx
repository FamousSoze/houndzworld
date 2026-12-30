import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, shopifyConfigured } from "@/lib/shopify";
import { toItem } from "@/lib/items";
import ProductBuy from "./ProductBuy";
import ProductGallery from "./ProductGallery";

export const revalidate = 60;

type Props = { params: Promise<{ handle: string }> };

async function load(handle: string) {
  if (!shopifyConfigured()) return null;
  try { return await getProduct(handle); } catch { return null; }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await load((await params).handle);
  return { title: p ? `${p.title} | HOUNDZWORLD` : "Shop | HOUNDZWORLD", description: p?.description.slice(0, 160) };
}

export default async function ProductPage({ params }: Props) {
  const p = await load((await params).handle);
  if (!p) notFound();

  const item = toItem(p);
  const sizeOption = p.options.find((o) => o.name !== "Title");
  const variants = p.variants.map((v) => ({ id: v.id, title: v.title, available: v.available }));

  return (
    <section className="stage-room" aria-label={p.title}>
      <div className="wrap">
        <Link href="/shop" className="back-link">← BACK TO SHOP</Link>
        <div className="product">
          <ProductGallery images={p.images} soldOut={!p.available} />
          <div className="product-info">
            <span className="stage-sub">{item.drop ? `${item.drop} · ` : ""}{item.brand}</span>
            <h1 className="product-title">{p.title}</h1>
            <p className="product-price">£{p.price.toFixed(2)}</p>
            {item.state === "low" ? <p className="buy-flag">ONLY {item.stock} LEFT</p> : null}
            {item.state === "new" ? <p className="buy-flag buy-flag-new">NEW IN</p> : null}
            <ProductBuy optionName={sizeOption?.name ?? "Option"} variants={variants} />
            {p.description ? <p className="product-desc">{p.description}</p> : null}
            <p className="product-note">UK DELIVERY ONLY. SHIPPING CALCULATED AT CHECKOUT.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
