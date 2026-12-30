import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { addLine, createCart, getCart, removeLine, shopifyConfigured, updateLine } from "@/lib/shopify";

export const dynamic = "force-dynamic";

const COOKIE = "hw-cart";
const VARIANT = /^gid:\/\/shopify\/ProductVariant\/\d+$/;
const LINE = /^gid:\/\/shopify\/CartLine\/[\w-]+(\?.*)?$/;
const CART = /^gid:\/\/shopify\/Cart\/[\w-]+(\?.*)?$/;

export async function POST(req: Request) {
  if (!shopifyConfigured()) return NextResponse.json({ error: "Shop is not connected yet." }, { status: 503 });

  let body: { action?: string; variantId?: string; lineId?: string; quantity?: number };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Bad request" }, { status: 400 }); }

  const jar = await cookies();
  const stored = jar.get(COOKIE)?.value;
  const cartId = stored && CART.test(stored) ? stored : undefined;
  const qty = Number.isInteger(body.quantity) ? Math.min(Math.max(body.quantity as number, 0), 10) : 1;

  try {
    let cart = cartId ? await getCart(cartId) : null;

    switch (body.action) {
      case "get":
        break;
      case "add": {
        if (!body.variantId || !VARIANT.test(body.variantId) || qty < 1) return NextResponse.json({ error: "Bad request" }, { status: 400 });
        cart = cart ? await addLine(cart.id, body.variantId, qty) : await createCart(body.variantId, qty);
        break;
      }
      case "update": {
        if (!cart || !body.lineId || !LINE.test(body.lineId)) return NextResponse.json({ error: "Bad request" }, { status: 400 });
        cart = qty === 0 ? await removeLine(cart.id, body.lineId) : await updateLine(cart.id, body.lineId, qty);
        break;
      }
      case "remove": {
        if (!cart || !body.lineId || !LINE.test(body.lineId)) return NextResponse.json({ error: "Bad request" }, { status: 400 });
        cart = await removeLine(cart.id, body.lineId);
        break;
      }
      default:
        return NextResponse.json({ error: "Bad request" }, { status: 400 });
    }

    const res = NextResponse.json({ cart });
    if (cart) {
      res.cookies.set(COOKIE, cart.id, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 30 });
    }
    return res;
  } catch (e) {
    console.error("cart error", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Could not update your basket. Try again." }, { status: 502 });
  }
}
