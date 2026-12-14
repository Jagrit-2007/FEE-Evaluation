import { Link } from 'react-router-dom';

export default function AuthSignedInView({ currentUser, onSignOut }) {
  return (
    <div className="auth-form-container">
      <h2 className="serif">Already Signed In</h2>
      <p style={{ marginBottom: '1.5rem' }}>
        You are currently signed in as{' '}
        <strong style={{ color: 'var(--plum)' }}>{currentUser.name}</strong> (
        {currentUser.email}).
      </p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Link
          to="/"
          style={{
            padding: '0.9rem 1.8rem',
            background: 'var(--plum)',
            color: 'var(--ivory)',
            textTransform: 'uppercase',
            fontSize: '12px',
            letterSpacing: '0.1em',
            display: 'inline-block',
          }}
        >
          Go to Home
        </Link>
        <button
          id="authLogoutBtn"
          onClick={onSignOut}
          style={{
            padding: '0.9rem 1.8rem',
            background: 'transparent',
            border: '1px solid var(--plum)',
            color: 'var(--plum)',
            textTransform: 'uppercase',
            fontSize: '12px',
            letterSpacing: '0.1em',
            cursor: 'pointer',
          }}
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
