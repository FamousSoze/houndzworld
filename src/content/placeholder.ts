// All placeholder content lives here so it is easy to find and replace.
export type ItemState = "available" | "new" | "low" | "locked" | "reservable" | "soldout";
export type Brand = "ONLYROUGH" | "HOUNDZWORLD";

export type Item = {
  id: string;
  name: string;
  brand: Brand;
  drop: string;
  price: number | null;
  state: ItemState;
  stock?: number;
  reserved?: number;
  target?: number;
  release?: string;
  archive?: boolean;
  /** Live products link to their page and show a photo. */
  href?: string;
  image?: string;
};

export const ITEMS: Item[] = [
  { id: "p1", name: "PLACEHOLDER TEE", brand: "ONLYROUGH", drop: "DROP 03", price: 35, state: "new" },
  { id: "p2", name: "PLACEHOLDER HOODIE", brand: "ONLYROUGH", drop: "DROP 03", price: 65, state: "low", stock: 3 },
  { id: "p3", name: "PLACEHOLDER CAP", brand: "HOUNDZWORLD", drop: "DROP 03", price: 28, state: "available" },
  { id: "p4", name: "PLACEHOLDER TEE", brand: "HOUNDZWORLD", drop: "DROP 02", price: 35, state: "soldout", archive: true },
  { id: "p5", name: "UNRELEASED PIECE", brand: "ONLYROUGH", drop: "DROP 04", price: 70, state: "reservable", reserved: 31, target: 50, release: "RESERVE BY 14 FEB" },
  { id: "p6", name: "UNRELEASED PIECE", brand: "HOUNDZWORLD", drop: "DROP 04", price: null, state: "locked", release: "COMING SOON" },
  { id: "p7", name: "PLACEHOLDER HOODIE", brand: "HOUNDZWORLD", drop: "DROP 02", price: 65, state: "available", archive: true },
  { id: "p8", name: "PLACEHOLDER BEANIE", brand: "ONLYROUGH", drop: "DROP 02", price: 22, state: "soldout", archive: true },
];

// Leave empty to hide the announcement bar. Add a line (a drop date, news, an event) to show it.
export const ANNOUNCEMENT = "";

export const MUSIC_TILES = [
  { id: "m1", title: "PLACEHOLDER RELEASE", meta: "ARTIST NAME", locked: false },
  { id: "m2", title: "PLACEHOLDER RELEASE", meta: "ARTIST NAME", locked: false },
  { id: "m3", title: "UNRELEASED", meta: "RELEASES 21 FEB", locked: true },
];

export const VIDEO_TILES = [
  { id: "v1", title: "PLACEHOLDER VIDEO", meta: "ARTIST NAME", locked: false },
  { id: "v2", title: "PLACEHOLDER VIDEO", meta: "ARTIST NAME", locked: false },
  { id: "v3", title: "UNRELEASED", meta: "PREMIERES SOON", locked: true },
];

export const AFFILIATES = [
  { id: "a1", name: "AFFILIATE NAME", roles: ["RAPPER"] },
  { id: "a2", name: "AFFILIATE NAME", roles: ["DJ", "PRODUCER"] },
  { id: "a3", name: "AFFILIATE NAME", roles: ["PHOTOGRAPHER"] },
];

export const SHOUTOUTS = [
  { id: "s1", title: "PLACEHOLDER SHOUTOUT HEADLINE", meta: "PEOPLE AND PROJECTS WE RATE" },
  { id: "s2", title: "PLACEHOLDER SHOUTOUT HEADLINE", meta: "PEOPLE AND PROJECTS WE RATE" },
];
