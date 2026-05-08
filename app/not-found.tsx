import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <span className="eyebrow">404 / ROUTE.NOT.FOUND</span>
        <h1>This route isn&apos;t part of the portfolio map.</h1>
        <p>
          The page may have moved, or the project slug doesn&apos;t exist in the
          current case-study index.
        </p>
        <div className="hero-actions">
          <Link href="/projects" className="glow-button">
            Browse Projects
          </Link>
          <Link href="/" className="glow-button glow-button--secondary">
            Return Home
          </Link>
        </div>
      </section>
    </div>
  );
}
