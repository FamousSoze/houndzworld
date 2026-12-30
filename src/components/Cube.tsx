type Props = {
  size?: "small" | "normal" | "big";
  tone?: "red" | "neutral" | "silhouette";
  still?: boolean;
};

/** CSS cube used as a stand-in until real 3D garment models exist (Phase 2). */
export default function Cube({ size = "normal", tone = "red", still = false }: Props) {
  const cls = ["cube-scene", size === "normal" ? "" : size, tone === "red" ? "" : tone, still ? "still" : ""]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={cls} aria-hidden="true">
      <div className="cube">
        <i className="cube-face" />
        <i className="cube-face" />
        <i className="cube-face" />
        <i className="cube-face" />
        <i className="cube-face" />
        <i className="cube-face" />
      </div>
    </div>
  );
}
