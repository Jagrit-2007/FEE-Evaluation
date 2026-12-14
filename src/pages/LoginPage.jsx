import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUsers, isValidEmail } from '../utils/auth';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  const [isRedirecting, setIsRedirecting] = useState(false);

  const timerRef = useRef(null);
  const navigate = useNavigate();
  const { currentUser, loginSession, logoutSession } = useAuth();

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setMessage({ text: 'Please enter your email address.', type: 'error' });
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setMessage({
        text: 'Please enter a valid email address.',
        type: 'error',
      });
      return;
    }
    if (!password) {
      setMessage({ text: 'Please enter your password.', type: 'error' });
      return;
    }

    const users = getUsers();
    const user = users.find((u) => u.email.toLowerCase() === cleanEmail);

    if (!user) {
      setMessage({
        text: 'No account found with this email. Please sign up first.',
        type: 'error',
      });
      return;
    }
    if (user.password !== password) {
      setMessage({
        text: 'Incorrect password. Please verify and try again.',
        type: 'error',
      });
      return;
    }

    setIsRedirecting(true);
    loginSession(user);
    setMessage({
      text: `Welcome back, ${user.name.split(' ')[0]}! Redirecting...`,
      type: 'success',
    });

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      navigate('/');
    }, 750);
  }

  function handleForgotPassword(e) {
    e.preventDefault();
    const emailVal = email.trim().toLowerCase();
    if (emailVal) {
      const user = getUsers().find((u) => u.email.toLowerCase() === emailVal);
      if (user) {
        setMessage({
          text: `Demo password reminder for ${user.email}: "${user.password}"`,
          type: 'success',
        });
        return;
      }
    }
    setMessage({
      text: 'Enter your email address above to view your demo password.',
      type: 'error',
    });
  }

  return (
    <section className="auth-wrapper">
      <div
        className="auth-image"
        style={{
          background:
            "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80') center/cover",
        }}
      ></div>

      {currentUser && !isRedirecting ? (
        <div className="auth-form-container">
          <h2 className="serif">Already Signed In</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            You are currently signed in as{' '}
            <strong style={{ color: 'var(--plum)' }}>
              {currentUser.name}
            </strong>{' '}
            ({currentUser.email}).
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
              onClick={logoutSession}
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
      ) : (
        <div className="auth-form-container">
          <h2 className="serif">Welcome Back</h2>
          <p>Enter your details to access your inner circle account.</p>

          <form
            className="auth-form"
            id="loginForm"
            noValidate
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              id="loginEmail"
              placeholder="Email Address"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              id="loginPassword"
              placeholder="Password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <p
              className={`form-message${message.type ? ` ${message.type}` : ''}`}
              id="formMessage"
              role="alert"
            >
              {message.text}
            </p>
            <button type="submit" className="dark">
              Sign In
            </button>
          </form>

          <div className="auth-links">
            <Link to="#" onClick={handleForgotPassword}>
              Forgot Password?
            </Link>
            <p>
              Don&apos;t have an account?{' '}
              <Link
                to="/signup.html"
                style={{ color: 'var(--rose)', fontWeight: 500 }}
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
