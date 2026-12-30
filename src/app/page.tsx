import Link from "next/link";
import Cube from "@/components/Cube";
import Slot from "@/components/Slot";
import { SOCIALS } from "@/content/social";
import { getProducts, shopifyConfigured, type ShopProduct } from "@/lib/shopify";
import { toItem } from "@/lib/items";
import { AFFILIATES, ANNOUNCEMENT, ITEMS, MUSIC_TILES, SHOUTOUTS, VIDEO_TILES } from "@/content/placeholder";

function Tiles({ tiles }: { tiles: { id: string; title: string; meta: string; locked: boolean }[] }) {
  return (
    <div className="tiles">
      {tiles.map((t, i) => (
        <a key={t.id} href="#" className={`tile${t.locked ? " locked" : ""}`}>
          <span className="tile-num">{String(i + 1).padStart(2, "0")}</span>
          <h3>{t.title}</h3>
          <div className="tile-meta">{t.locked ? "LOCKED · " : ""}{t.meta}</div>
        </a>
      ))}
    </div>
  );
}

export const revalidate = 60;

export default async function HomePage() {
  // Live products when the shop is connected, placeholders otherwise.
  let products: ShopProduct[] = [];
  if (shopifyConfigured()) {
    try { products = await getProducts(); } catch (e) { console.error("home load failed", e instanceof Error ? e.message : e); }
  }
  const live = products.length > 0;
  const liveItems = products.map(toItem).filter((i) => !i.archive);
  const featured = live ? products[0] : null;
  const featuredItem = featured ? toItem(featured) : null;
  const gridItems = live ? liveItems.slice(0, 4) : [ITEMS[0], ITEMS[1], ITEMS[4], ITEMS[5]];

  const reservable = ITEMS.find((i) => i.state === "reservable")!;
  const pct = Math.round(((reservable.reserved ?? 0) / (reservable.target ?? 1)) * 100);

  return (
    <>
      {ANNOUNCEMENT ? (
        <div className="announce">
          <div className="wrap"><p>{ANNOUNCEMENT}</p></div>
        </div>
      ) : null}

      <div className="wrap">
        {/* Hero slot: one slot you control. Shows a drop, a release or an event. */}
        <section className="hero" aria-labelledby="hero-title">
          {featured && featuredItem ? (
            <>
              <div className="hero-copy">
                <span className="eyebrow">{featuredItem.state === "new" ? "NEW IN" : "FEATURED"} · {featuredItem.brand}</span>
                <h1 id="hero-title" className="display" style={{ fontSize: "clamp(26px, 4.6vw, 52px)", lineHeight: 1.08 }}>{featured.title}</h1>
                <p>£{featured.price.toFixed(2)} · Available now. UK delivery, secure checkout on Shopify.</p>
                <div className="hero-actions">
                  <Link href={`/shop/${featured.handle}`} className="btn btn-primary">Shop now</Link>
                  <Link href="/shop" className="btn btn-secondary">All items</Link>
                </div>
              </div>
              <div className="hero-visual">
                {featured.images[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="hero-photo" src={`${featured.images[0].url}${featured.images[0].url.includes("?") ? "&" : "?"}width=900`} alt={featured.images[0].alt} fetchPriority="high" />
                ) : <Cube size="big" />}
              </div>
            </>
          ) : (
            <>
              <div className="hero-copy">
                <span className="eyebrow">NEXT DROP · LOCKED</span>
                <h1 id="hero-title" className="display">DROP 04</h1>
                <p>Placeholder hero. This slot switches between a clothing drop, a music release or an event without any code changes.</p>
                <div className="meter" aria-label={`${reservable.reserved} of ${reservable.target} reserved`}>
                  <div className="meter-top"><span>{reservable.reserved} / {reservable.target} RESERVED</span><span>{reservable.release}</span></div>
                  <div className="meter-bar"><div className="meter-fill" style={{ width: `${pct}%` }} /></div>
                </div>
                <div className="hero-actions">
                  <Link href="/shop" className="btn btn-primary">View drop</Link>
                  <Link href="/music" className="btn btn-secondary">Listen</Link>
                </div>
              </div>
              <div className="hero-visual"><Cube size="big" /></div>
            </>
          )}
        </section>

        <section className="row" aria-labelledby="new-title">
          <div className="row-head">
            <h2 id="new-title" className="section-title">New in shop</h2>
            <Link href="/shop">ALL ITEMS →</Link>
          </div>
          <div className="slots">
            {gridItems.map((i) => <Slot key={i.id} item={i} />)}
          </div>
        </section>

        <section className="row" aria-labelledby="music-title">
          <div className="row-head">
            <h2 id="music-title" className="section-title">Latest music</h2>
            <Link href="/music">ALL MUSIC →</Link>
          </div>
          <Tiles tiles={MUSIC_TILES} />
        </section>

        <section className="row" aria-labelledby="videos-title">
          <div className="row-head">
            <h2 id="videos-title" className="section-title">Latest videos</h2>
            <Link href="/videos">ALL VIDEOS →</Link>
          </div>
          <Tiles tiles={VIDEO_TILES} />
        </section>

        <section className="row" aria-labelledby="aff-title">
          <div className="row-head">
            <h2 id="aff-title" className="section-title">Affiliates</h2>
            <Link href="/affiliates">ALL AFFILIATES →</Link>
          </div>
          <div className="cards">
            {AFFILIATES.map((a) => (
              <a key={a.id} href="#" className="card">
                <div className="card-photo">PLACEHOLDER PHOTO</div>
                <div className="card-body">
                  <div className="card-name">{a.name}</div>
                  <div className="role-tags">{a.roles.map((r) => <span key={r}>{r}</span>)}</div>
                  <div className="socials" aria-hidden="true"><span /><span /><span /></div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="row editorial" aria-labelledby="shout-title">
          <div className="row-head">
            <h2 id="shout-title" className="section-title" style={{ fontFamily: "var(--font-display)" }}>From Shoutouts</h2>
            <Link href="/shoutouts">ALL SHOUTOUTS →</Link>
          </div>
          <div className="two-col">
            {SHOUTOUTS.map((s) => (
              <a key={s.id} href="#" className="card">
                <div className="card-photo">PLACEHOLDER IMAGE</div>
                <div className="card-body">
                  <h3>{s.title}</h3>
                  <div className="placeholder-note">{s.meta}</div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="row" aria-labelledby="social-title">
          <div className="row-head">
            <h2 id="social-title" className="section-title">Follow</h2>
            <span className="placeholder-note">Static thumbnails that link out. No live feeds.</span>
          </div>
          <div className="social-strip">
            {SOCIALS.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} ${s.handle} (opens in a new tab)`}>
                {s.name.toUpperCase()}
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
