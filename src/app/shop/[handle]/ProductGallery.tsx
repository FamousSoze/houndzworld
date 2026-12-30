"use client";

import { useState } from "react";

const sized = (url: string, w: number) => `${url}${url.includes("?") ? "&" : "?"}width=${w}`;

export default function ProductGallery({ images, soldOut }: { images: { url: string; alt: string }[]; soldOut: boolean }) {
  const [i, setI] = useState(0);
  const cur = images[i];
  return (
    <div className="product-media">
      <div className={`product-stage${soldOut ? " is-soldout" : ""}`}>
        {cur ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={sized(cur.url, 1100)} alt={cur.alt} />
        ) : (
          <span className="stage-sub">NO PHOTO YET</span>
        )}
        {soldOut ? <span className="tag tag-soldout">SOLD OUT</span> : null}
      </div>
      {images.length > 1 ? (
        <div className="thumbs" role="group" aria-label="Product photos">
          {images.map((im, n) => (
            <button key={im.url} type="button" className="thumb" aria-pressed={n === i} aria-label={`Photo ${n + 1} of ${images.length}`} onClick={() => setI(n)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sized(im.url, 160)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
