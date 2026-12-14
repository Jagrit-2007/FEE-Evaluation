import { useSearchParams, Link } from 'react-router-dom';

export default function ThankYouPage() {
  const [searchParams] = useSearchParams();
  const emailParam = searchParams.get('email');

  let storedEmail;
  try {
    storedEmail = localStorage.getItem('elossence_last_subscriber');
  } catch {
    storedEmail = null;
  }

  const finalEmail = emailParam || storedEmail || 'your email';

  return (
    <main className="thankyou-section">
      <div className="thankyou-card">
        <div className="logo-mark">
          <span className="loop loop-left"></span>
          <span className="loop loop-right"></span>
        </div>

        <div className="thankyou-tag">
          Subscription Confirmed &bull; Maison Elossence
        </div>
        <h1 className="serif">Welcome to the Inner Circle</h1>
        <p className="lead">
          Thank you for subscribing. You are now officially enrolled in our
          private circle of fashion enthusiasts. You will be the first to
          receive editorial lookbooks, seasonal runway releases, and private
          atelier insights.
        </p>

        <div className="subscriber-pill">
          <span className="icon">&#9993;</span>
          <span>
            Subscribed with:{' '}
            <strong id="user-email" style={{ color: 'var(--plum)' }}>
              {finalEmail}
            </strong>
          </span>
        </div>

        <div className="thankyou-perks">
          <div className="perk-item">
            <div className="perk-icon">&#10022;</div>
            <h4 className="serif">Early Runway Access</h4>
            <p>Priority viewing and discovery before public release.</p>
          </div>
          <div className="perk-item">
            <div className="perk-icon">&#10022;</div>
            <h4 className="serif">Curated Edits</h4>
            <p>
              Handpicked sartorial recommendations tailored to seasonal trends.
            </p>
          </div>
          <div className="perk-item">
            <div className="perk-icon">&#10022;</div>
            <h4 className="serif">Private Atelier Notes</h4>
            <p>Styling philosophies and fabric care advice from artisans.</p>
          </div>
        </div>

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
