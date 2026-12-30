// Server-only Shopify Storefront API client.
// Secrets come from environment variables (set in Vercel), never from the code.
import "server-only";

const API_VERSION = "2026-07";

export const shopifyConfigured = () =>
  Boolean(process.env.SHOPIFY_STORE_DOMAIN && process.env.SHOPIFY_STOREFRONT_TOKEN);

type GqlResult<T> = { data?: T; errors?: { message: string }[] };

async function storefront<T>(query: string, variables: Record<string, unknown> = {}, cache: "revalidate" | "none" = "revalidate"): Promise<T> {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_STOREFRONT_TOKEN;
  if (!domain || !token) throw new Error("Shopify env vars are not set");
  const res = await fetch(`https://${domain}/api/${API_VERSION}/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": token },
    body: JSON.stringify({ query, variables }),
    ...(cache === "none" ? { cache: "no-store" as const } : { next: { revalidate: 60 } }),
  });
  if (!res.ok) throw new Error(`Shopify responded ${res.status}`);
  const json = (await res.json()) as GqlResult<T>;
  if (json.errors?.length) throw new Error(json.errors.map((e) => e.message).join("; "));
  return json.data as T;
}

// ---------- Products -------------------------------------------------------
export type ShopVariant = { id: string; title: string; available: boolean; price: number };
export type ShopProduct = {
  id: string;
  handle: string;
  title: string;
  vendor: string;
  tags: string[];
  createdAt: string;
  description: string;
  available: boolean;
  totalInventory: number | null;
  price: number;
  images: { url: string; alt: string }[];
  options: { name: string; values: string[] }[];
  variants: ShopVariant[];
};

const productFields = (inventory: boolean) => `
  id handle title vendor tags createdAt description availableForSale
  ${inventory ? "totalInventory" : ""}
  priceRange { minVariantPrice { amount } }
  images(first: 8) { nodes { url altText } }
  options { name values }
  variants(first: 50) { nodes { id title availableForSale price { amount } } }
`;

type RawProduct = {
  id: string; handle: string; title: string; vendor: string; tags: string[]; createdAt: string;
  description: string; availableForSale: boolean; totalInventory?: number | null;
  priceRange: { minVariantPrice: { amount: string } };
  images: { nodes: { url: string; altText: string | null }[] };
  options: { name: string; values: string[] }[];
  variants: { nodes: { id: string; title: string; availableForSale: boolean; price: { amount: string } }[] };
};

function mapProduct(p: RawProduct): ShopProduct {
  return {
    id: p.id,
    handle: p.handle,
    title: p.title,
    vendor: p.vendor,
    tags: p.tags,
    createdAt: p.createdAt,
    description: p.description,
    available: p.availableForSale,
    totalInventory: typeof p.totalInventory === "number" ? p.totalInventory : null,
    price: Number(p.priceRange.minVariantPrice.amount),
    images: p.images.nodes.map((i) => ({ url: i.url, alt: i.altText ?? p.title })),
    options: p.options,
    variants: p.variants.nodes.map((v) => ({ id: v.id, title: v.title, available: v.availableForSale, price: Number(v.price.amount) })),
  };
}

// Inventory counts need an extra Storefront permission. Try with it, fall back without.
async function withInventoryFallback<T>(build: (inv: boolean) => string, vars: Record<string, unknown>): Promise<T> {
  try {
    return await storefront<T>(build(true), vars);
  } catch {
    return await storefront<T>(build(false), vars);
  }
}

export async function getProducts(): Promise<ShopProduct[]> {
  const data = await withInventoryFallback<{ products: { nodes: RawProduct[] } }>(
    (inv) => `query { products(first: 100, sortKey: CREATED_AT, reverse: true) { nodes { ${productFields(inv)} } } }`,
    {},
  );
  return data.products.nodes.map(mapProduct);
}

export async function getProduct(handle: string): Promise<ShopProduct | null> {
  const data = await withInventoryFallback<{ product: RawProduct | null }>(
    (inv) => `query ($handle: String!) { product(handle: $handle) { ${productFields(inv)} } }`,
    { handle },
  );
  return data.product ? mapProduct(data.product) : null;
}

// ---------- Cart -----------------------------------------------------------
export type CartLine = {
  id: string; quantity: number; variantTitle: string; price: number;
  title: string; handle: string; image: string | null;
};
export type Cart = { id: string; checkoutUrl: string; count: number; subtotal: number; lines: CartLine[] };

const cartFields = `
  id checkoutUrl totalQuantity
  cost { subtotalAmount { amount } }
  lines(first: 50) { nodes { id quantity merchandise { ... on ProductVariant {
    title price { amount } image { url } product { title handle } } } } }
`;

type RawCart = {
  id: string; checkoutUrl: string; totalQuantity: number;
  cost: { subtotalAmount: { amount: string } };
  lines: { nodes: { id: string; quantity: number; merchandise: { title: string; price: { amount: string }; image: { url: string } | null; product: { title: string; handle: string } } }[] };
};

function mapCart(c: RawCart): Cart {
  return {
    id: c.id,
    checkoutUrl: c.checkoutUrl,
    count: c.totalQuantity,
    subtotal: Number(c.cost.subtotalAmount.amount),
    lines: c.lines.nodes.map((l) => ({
      id: l.id,
      quantity: l.quantity,
      variantTitle: l.merchandise.title,
      price: Number(l.merchandise.price.amount),
      title: l.merchandise.product.title,
      handle: l.merchandise.product.handle,
      image: l.merchandise.image?.url ?? null,
    })),
  };
}

type Errs = { userErrors: { message: string }[] };
const fail = (e: Errs) => { if (e.userErrors?.length) throw new Error(e.userErrors.map((x) => x.message).join("; ")); };

export async function getCart(id: string): Promise<Cart | null> {
  const d = await storefront<{ cart: RawCart | null }>(`query ($id: ID!) { cart(id: $id) { ${cartFields} } }`, { id }, "none");
  return d.cart ? mapCart(d.cart) : null;
}
export async function createCart(variantId: string, quantity: number): Promise<Cart> {
  const d = await storefront<{ cartCreate: { cart: RawCart | null } & Errs }>(
    `mutation ($lines: [CartLineInput!]!) { cartCreate(input: { lines: $lines }) { cart { ${cartFields} } userErrors { message } } }`,
    { lines: [{ merchandiseId: variantId, quantity }] }, "none");
  fail(d.cartCreate);
  return mapCart(d.cartCreate.cart!);
}
export async function addLine(cartId: string, variantId: string, quantity: number): Promise<Cart> {
  const d = await storefront<{ cartLinesAdd: { cart: RawCart | null } & Errs }>(
    `mutation ($cartId: ID!, $lines: [CartLineInput!]!) { cartLinesAdd(cartId: $cartId, lines: $lines) { cart { ${cartFields} } userErrors { message } } }`,
    { cartId, lines: [{ merchandiseId: variantId, quantity }] }, "none");
  fail(d.cartLinesAdd);
  return mapCart(d.cartLinesAdd.cart!);
}
export async function updateLine(cartId: string, lineId: string, quantity: number): Promise<Cart> {
  const d = await storefront<{ cartLinesUpdate: { cart: RawCart | null } & Errs }>(
    `mutation ($cartId: ID!, $lines: [CartLineUpdateInput!]!) { cartLinesUpdate(cartId: $cartId, lines: $lines) { cart { ${cartFields} } userErrors { message } } }`,
    { cartId, lines: [{ id: lineId, quantity }] }, "none");
  fail(d.cartLinesUpdate);
  return mapCart(d.cartLinesUpdate.cart!);
}
export async function removeLine(cartId: string, lineId: string): Promise<Cart> {
  const d = await storefront<{ cartLinesRemove: { cart: RawCart | null } & Errs }>(
    `mutation ($cartId: ID!, $lineIds: [ID!]!) { cartLinesRemove(cartId: $cartId, lineIds: $lineIds) { cart { ${cartFields} } userErrors { message } } }`,
    { cartId, lineIds: [lineId] }, "none");
  fail(d.cartLinesRemove);
  return mapCart(d.cartLinesRemove.cart!);
}
