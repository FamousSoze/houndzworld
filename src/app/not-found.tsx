import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap page-head">
      <span className="eyebrow">ERROR 404</span>
      <h1 className="display">Not found</h1>
      <p>That page doesn&apos;t exist (yet).</p>
      <p style={{ marginTop: 18 }}><Link href="/" className="btn btn-primary">Back home</Link></p>
    </div>
  );
}
