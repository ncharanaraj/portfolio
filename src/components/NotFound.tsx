import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="missing">
      <div className="page-shell">
        <p className="section-label">[Error // 404]</p>
        <p className="error-number" aria-hidden="true">
          404<span>_</span>
        </p>
        <h1>Page not found.</h1>
        <p className="closing-copy">
          This page may have moved, or the link may be incorrect.
        </p>
        <div className="hero-actions">
          <Link to="/">Back to Home</Link>
          <Link to="/#projects-section">Explore Projects →</Link>
        </div>
      </div>
    </div>
  );
}
