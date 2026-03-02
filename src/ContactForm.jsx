import { useRef, useState, useEffect } from 'react';
import emailjs from 'emailjs-com';
import './ContactForm.css';

const ContactForm = ({ onClose }) => {
  const form = useRef();
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    document.body.style.overflow = 'hidden';
    // Initialize EmailJS with your public key
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 400);
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current
      );
      setStatus('success');
      form.current.reset();
      setTimeout(handleClose, 2500);
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`cf-overlay ${visible ? 'cf-visible' : ''}`} onClick={handleClose}>
      <div className="cf-panel" onClick={(e) => e.stopPropagation()}>

        <button className="cf-close" onClick={handleClose} aria-label="Close">
          <span /><span />
        </button>

        <div className="cf-header">
          <span className="cf-eyebrow">Contact</span>
          <h2 className="cf-title">Get in touch</h2>
          <p className="cf-subtitle">I'll respond within 24 hours.</p>
        </div>

        <form ref={form} onSubmit={sendEmail} className="cf-form" noValidate>

          <div className="cf-row">
            <div className={`cf-field ${focused === 'user_name' ? 'cf-field--active' : ''}`}>
              <label htmlFor="user_name">Name</label>
              <input
                type="text" id="user_name" name="user_name"
                placeholder="Your full name" required
                onFocus={() => setFocused('user_name')}
                onBlur={() => setFocused(null)}
              />
              <div className="cf-line" />
            </div>

            <div className={`cf-field ${focused === 'user_email' ? 'cf-field--active' : ''}`}>
              <label htmlFor="user_email">Email</label>
              <input
                type="email" id="user_email" name="user_email"
                placeholder="you@example.com" required
                onFocus={() => setFocused('user_email')}
                onBlur={() => setFocused(null)}
              />
              <div className="cf-line" />
            </div>
          </div>

          <div className={`cf-field ${focused === 'subject' ? 'cf-field--active' : ''}`}>
            <label htmlFor="subject">Subject</label>
            <input
              type="text" id="subject" name="subject"
              placeholder="What is this regarding?" required
              onFocus={() => setFocused('subject')}
              onBlur={() => setFocused(null)}
            />
            <div className="cf-line" />
          </div>

          <div className={`cf-field ${focused === 'message' ? 'cf-field--active' : ''}`}>
            <label htmlFor="message">Message</label>
            <textarea
              id="message" name="message" rows="5"
              placeholder="Share your thoughts, project details, or questions…" required
              onFocus={() => setFocused('message')}
              onBlur={() => setFocused(null)}
            />
            <div className="cf-line" />
          </div>

          <div className="cf-footer">
            {status === 'success' && (
              <p className="cf-status cf-status--success">
                <i className="fa-solid fa-circle-check"></i> Message sent — I'll be in touch soon.
              </p>
            )}
            {status === 'error' && (
              <p className="cf-status cf-status--error">
                <i className="fa-solid fa-circle-xmark"></i> Something went wrong. Please try again.
              </p>
            )}

            <button type="submit" className="cf-submit" disabled={loading}>
              {loading ? (
                <span className="cf-spinner" />
              ) : (
                <>
                  <span>Send message</span>
                  <i className="fa-solid fa-arrow-right"></i>
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default ContactForm;
