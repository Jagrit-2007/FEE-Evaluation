import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState({ text: '', status: '' });
  const [hasError, setHasError] = useState(false);

  const inputRef = useRef(null);
  const timerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const cleanEmail = email.trim();

    if (!cleanEmail) {
      setFeedback({ text: 'Please enter your email address.', status: 'error' });
      setHasError(true);
      if (inputRef.current) inputRef.current.focus();
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      setFeedback({
        text: 'Please provide a valid email address (e.g. name@domain.com).',
        status: 'error',
      });
      setHasError(true);
      if (inputRef.current) inputRef.current.focus();
      return;
    }

    try {
      const stored = localStorage.getItem('elossence_subscribers');
      const subscribers = stored ? JSON.parse(stored) : [];

      const exists = subscribers.some(
        (sub) =>
          (typeof sub === 'string' ? sub : sub.email).toLowerCase() ===
          cleanEmail.toLowerCase()
      );

      if (!exists) {
        subscribers.push({
          email: cleanEmail,
          subscribedAt: new Date().toISOString(),
        });
        localStorage.setItem(
          'elossence_subscribers',
          JSON.stringify(subscribers)
        );
      }

      localStorage.setItem('elossence_last_subscriber', cleanEmail);
    } catch (err) {
      console.warn('Storage error:', err);
    }

    setFeedback({ text: 'Preparing your invitation...', status: 'success' });
    setHasError(false);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      navigate(`/thankyou.html?email=${encodeURIComponent(cleanEmail)}`);
    }, 450);
  }

  return (
    <section className="container newsletter">
      <h2 className="serif">Join the Inner Circle</h2>
      <p>
        Subscribe to receive updates on exclusive runway releases, styling
        inspirations, and private atelier viewings.
      </p>
      <form
        id="newsletter-form"
        className="form-group"
        noValidate
        onSubmit={handleSubmit}
      >
        <input
          ref={inputRef}
          type="email"
          id="newsletter-email"
          placeholder="Enter your email address"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={hasError ? { borderColor: '#b94a48' } : undefined}
        />
        <button type="submit" id="newsletter-btn">
          Subscribe
        </button>
      </form>
      <div
        id="newsletter-msg"
        className={`newsletter-feedback${feedback.status ? ` ${feedback.status}` : ''}`}
      >
        {feedback.text}
      </div>
    </section>
  );
}
