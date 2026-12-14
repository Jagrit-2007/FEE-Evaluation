import { Fragment, useState, useRef, useEffect } from 'react';
import { useToast } from '../hooks/useToast';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const INITIAL_ERRORS = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function getFieldError(field, value) {
  const val = (value || '').trim();
  if (field === 'name' && val.length < 2) {
    return 'Please enter your full name.';
  }
  if (field === 'email') {
    if (!val) return 'Email address is required.';
    if (!EMAIL_REGEX.test(val)) return 'Please provide a valid email format.';
  }
  if (field === 'subject' && !val) {
    return 'Please select a topic of inquiry.';
  }
  if (field === 'message' && val.length < 10) {
    return 'Please include a message with at least 10 characters.';
  }
  return '';
}

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState(null);

  const nameInputRef = useRef(null);
  const timerRef = useRef(null);
  const { showToast } = useToast();

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  function handleBlur(field) {
    const err = getFieldError(field, form[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      const err = getFieldError(field, value);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nextErrors = {
      name: getFieldError('name', form.name),
      email: getFieldError('email', form.email),
      subject: getFieldError('subject', form.subject),
      message: getFieldError('message', form.message),
    };
    setErrors(nextErrors);

    const isValid = Object.values(nextErrors).every((msg) => !msg);
    if (!isValid) {
      showToast('Please correct the highlighted fields.', '⚠');
      return;
    }

    setIsSubmitting(true);

    const ticketId = 'ELO-' + Math.floor(100000 + Math.random() * 900000);
    const inquiryData = {
      id: ticketId,
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject,
      message: form.message.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      const stored = localStorage.getItem('elossence_inquiries');
      const inquiries = stored ? JSON.parse(stored) : [];
      inquiries.unshift(inquiryData);
      localStorage.setItem('elossence_inquiries', JSON.stringify(inquiries));
    } catch (err) {
      console.warn('Storage error on inquiry:', err);
    }

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setSubmittedTicket(inquiryData);
      setIsSubmitting(false);
      showToast('Your inquiry has been delivered to the atelier concierge.', '✦');
    }, 600);
  }

  function handleReset() {
    setForm(INITIAL_FORM);
    setErrors(INITIAL_ERRORS);
    setSubmittedTicket(null);
    requestAnimationFrame(() => {
      if (nameInputRef.current) {
        nameInputRef.current.focus();
      }
    });
  }

  return (
    <Fragment>
      <section className="contact-hero">
        <h1 className="serif">Client Services &amp; Concierge</h1>
        <p>
          Whether you require personalized styling guidance, inquiries on our
          curated edits, or bespoke concierge assistance, the Elossence Maison
          is devoted to attending to your wishes.
        </p>
      </section>

      <main className="container contact-wrapper">
        <div className="contact-grid">
          <aside className="contact-info-panel">
            <h3 className="serif">Maison Elossence</h3>
            <p>
              Curating timeless elegance and contemporary silhouettes. Our
              dedicated concierge team is at your disposal for all styling
              inquiries and personal consultations.
            </p>

            <div className="info-item">
              <div className="info-label">Direct Atelier Correspondence</div>
              <div className="info-val">
                <a href="mailto:concierge@elossence.com">
                  concierge@elossence.com
                </a>
              </div>
            </div>

            <div className="info-item">
              <div className="info-label">Concierge Hours (GMT)</div>
              <div className="info-val">
                Monday &ndash; Saturday: 09:00 &ndash; 20:00
                <br />
                Sunday: Private Appointments Only
              </div>
            </div>

            <div className="info-item">
              <div className="info-label">Flagship Showroom</div>
              <div className="info-val">
                14 Rue de la Paix, 75002 Paris
                <br />
                Mayfair Showcase, London W1K
              </div>
            </div>

            <div className="atelier-services">
              <h4 className="serif">Specialist Services</h4>
              <ul>
                <li>Personalized Wardrobe Curation</li>
                <li>Runway &amp; Editorial Consultation</li>
                <li>Private Atelier Appointments</li>
                <li>Garment Care &amp; Fabric Advisory</li>
              </ul>
            </div>
          </aside>

          <section className="contact-form-panel">
            <h3 className="serif">Send a Message</h3>
            <p>
              Complete the form below and our styling concierge will respond
              within 24 business hours.
            </p>

            <form
              id="contactForm"
              className="contact-form"
              noValidate
              style={{ display: submittedTicket ? 'none' : 'flex' }}
              onSubmit={handleSubmit}
            >
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contactName">Your Name *</label>
                  <input
                    ref={nameInputRef}
                    type="text"
                    id="contactName"
                    placeholder="e.g. Eleanor Vance"
                    required
                    autoComplete="name"
                    value={form.name}
                    className={errors.name ? 'error' : undefined}
                    onBlur={() => handleBlur('name')}
                    onChange={(e) => handleChange('name', e.target.value)}
                  />
                  <div className="field-error-text" id="error-name">
                    {errors.name}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contactEmail">Email Address *</label>
                  <input
                    type="email"
                    id="contactEmail"
                    placeholder="e.g. eleanor@maison.com"
                    required
                    autoComplete="email"
                    value={form.email}
                    className={errors.email ? 'error' : undefined}
                    onBlur={() => handleBlur('email')}
                    onChange={(e) => handleChange('email', e.target.value)}
                  />
                  <div className="field-error-text" id="error-email">
                    {errors.email}
                  </div>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contactSubject">Subject of Inquiry *</label>
                <select
                  id="contactSubject"
                  required
                  value={form.subject}
                  className={errors.subject ? 'error' : undefined}
                  onBlur={() => handleBlur('subject')}
                  onChange={(e) => handleChange('subject', e.target.value)}
                >
                  <option value="" disabled>
                    Please select a subject...
                  </option>
                  <option value="Personal Styling Advice">
                    Personal Styling Consultation
                  </option>
                  <option value="Curated Collection Inquiry">
                    Curated Collection &amp; Outfit Inquiries
                  </option>
                  <option value="Bespoke Private Appointment">
                    Bespoke Private Showroom Appointment
                  </option>
                  <option value="Editorial & Press">
                    Editorial, Press &amp; Brand Partnerships
                  </option>
                  <option value="General Feedback">
                    General Client Services Feedback
                  </option>
                </select>
                <div className="field-error-text" id="error-subject">
                  {errors.subject}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contactMessage">Your Message *</label>
                <textarea
                  id="contactMessage"
                  rows={6}
                  placeholder="Describe your inquiry, sizing preference, or desired styling guidance..."
                  required
                  value={form.message}
                  className={errors.message ? 'error' : undefined}
                  onBlur={() => handleBlur('message')}
                  onChange={(e) => handleChange('message', e.target.value)}
                ></textarea>
                <div className="field-error-text" id="error-message">
                  {errors.message}
                </div>
              </div>

              <button
                type="submit"
                className="btn-contact-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Transmitting...' : 'Send Inquiry'}
              </button>
            </form>

            <div
              id="contactSuccess"
              className="contact-success-state"
              style={{ display: submittedTicket ? 'block' : 'none' }}
            >
              <div className="success-icon">&#10003;</div>
              <h3 className="serif">
                Thank You,{' '}
                <span id="successClientName">
                  {submittedTicket ? submittedTicket.name : 'Valued Client'}
                </span>
              </h3>
              <p>
                Your correspondence has been received by our private concierge
                team. A dedicated consultant will review your request and reply
                to{' '}
                <strong
                  id="successClientEmail"
                  style={{ color: 'var(--plum)' }}
                >
                  {submittedTicket ? submittedTicket.email : 'your email'}
                </strong>{' '}
                shortly.
              </p>
              <div className="contact-ticket">
                Inquiry Reference:{' '}
                <span id="successTicketId">
                  {submittedTicket ? submittedTicket.id : '#ELO-849201'}
                </span>
              </div>
              <div>
                <button
                  type="button"
                  id="btnResetContact"
                  className="btn-thankyou-secondary"
                  style={{ cursor: 'pointer' }}
                  onClick={handleReset}
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </Fragment>
  );
}
