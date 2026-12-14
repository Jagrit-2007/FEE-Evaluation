import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUsers, saveUsers, isValidEmail } from '../utils/auth';
import { useAuth } from '../hooks/useAuth';
import AuthSignedInView from '../components/AuthSignedInView';

export default function SignupPage() {
  const [name, setName] = useState('');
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
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || cleanName.length < 2) {
      setMessage({
        text: 'Please enter your full name (at least 2 letters).',
        type: 'error',
      });
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setMessage({
        text: 'Please enter a valid email address.',
        type: 'error',
      });
      return;
    }
    if (password.length < 6) {
      setMessage({
        text: 'Password must be at least 6 characters.',
        type: 'error',
      });
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      setMessage({
        text: 'An account with this email already exists. Please sign in.',
        type: 'error',
      });
      return;
    }

    const newUser = { name: cleanName, email: cleanEmail, password };
    users.push(newUser);
    saveUsers(users);
    setIsRedirecting(true);
    loginSession(newUser);

    setMessage({
      text: `Account created! Welcome, ${cleanName.split(' ')[0]}. Redirecting...`,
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

  return (
    <section className="auth-wrapper">
      <div
        className="auth-image"
        style={{
          background:
            "url('https://plus.unsplash.com/premium_photo-1664202526559-e21e9c0fb46a?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D') center/cover",
        }}
      ></div>

      {currentUser && !isRedirecting ? (
        <AuthSignedInView
          currentUser={currentUser}
          onSignOut={logoutSession}
        />
      ) : (
        <div className="auth-form-container">
          <h2 className="serif">Join the Inner Circle</h2>
          <p>Create an account for exclusive access to editorial releases.</p>

          <form
            className="auth-form"
            id="signupForm"
            noValidate
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              id="signupName"
              placeholder="Full Name"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              id="signupEmail"
              placeholder="Email Address"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              id="signupPassword"
              placeholder="Create Password (min. 6 chars)"
              required
              autoComplete="new-password"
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
              Create Account
            </button>
          </form>

          <div className="auth-links">
            <p>
              Already a member?{' '}
              <Link
                to="/login.html"
                style={{ color: 'var(--rose)', fontWeight: 500 }}
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
