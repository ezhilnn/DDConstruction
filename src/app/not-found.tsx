import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <p className="eyebrow">404 · PAGE NOT FOUND</p>
      <h1>
        We can’t find
        <br />
        <em>that page.</em>
      </h1>
      <Link className="button button-dark" href="/">
        Return home ↗
      </Link>
    </main>
  );
}
