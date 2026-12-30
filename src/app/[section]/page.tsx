import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SECTIONS, STUB_SLUGS } from "@/lib/sections";

type Params = { section: string };

export function generateStaticParams() {
  return STUB_SLUGS.map((section) => ({ section }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { section } = await params;
  const s = SECTIONS.find((x) => x.slug === section);
  return { title: s ? `${s.label[0]}${s.label.slice(1).toLowerCase()} | HOUNDZWORLD` : "HOUNDZWORLD" };
}

export const dynamicParams = false;

export default async function SectionStub({ params }: { params: Promise<Params> }) {
  const { section } = await params;
  const s = SECTIONS.find((x) => x.slug === section);
  if (!s) notFound();

  return (
    <div className="wrap">
      <div className="page-head">
        <span className="eyebrow">HOUNDZWORLD</span>
        <h1 className="display">{s.label}</h1>
        <p>{s.blurb}</p>
      </div>
      <div className="row">
        <div className="tiles">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className={`tile${n > 3 ? " locked" : ""}`} aria-hidden="true">
              <span className="tile-num">{String(n).padStart(2, "0")}</span>
              <h3>PLACEHOLDER</h3>
              <div className="tile-meta">{n > 3 ? "LOCKED · COMING SOON" : "SLOT"}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="phase-panel">THIS SECTION IS A SHELL. REAL CONTENT ARRIVES IN {s.phase.toUpperCase()}.</div>
    </div>
  );
}
