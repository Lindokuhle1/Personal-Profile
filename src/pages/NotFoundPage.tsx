import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="not-found section-wrap">
      <p className="eyebrow">404 / Not found</p>
      <h1>This page isn’t here.</h1>
      <p>The page may have moved, or the link may be incorrect.</p>
      <Link className="button button-primary" to="/">Return to portfolio</Link>
    </section>
  );
}
