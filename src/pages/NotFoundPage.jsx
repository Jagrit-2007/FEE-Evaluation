import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="thankyou-section">
      <div className="thankyou-card">
        <div className="logo-mark">
          <span className="loop loop-left"></span>
          <span className="loop loop-right"></span>
        </div>

        <div className="thankyou-tag">404 &bull; Maison Elossence</div>
        <h1 className="serif">Page Not Found</h1>
        <p className="lead">
          The page you are looking for could not be found in our curated
          collections. Return to the showcase or explore our Men&apos;s and
          Women&apos;s edits.
        </p>

        <div className="thankyou-actions">
          <Link to="/" className="btn-thankyou-primary">
            Return to Home
          </Link>
          <Link to="/men/men.html" className="btn-thankyou-secondary">
            Explore Men&apos;s Edit
          </Link>
          <Link to="/women/index.html" className="btn-thankyou-secondary">
            Explore Women&apos;s Edit
          </Link>
        </div>
      </div>
    </main>
  );
}
