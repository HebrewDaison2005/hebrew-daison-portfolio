import { AlertCircle, Check, Copy, Mail, Send } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Contact.css';

export function Contact() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setNotice('Please complete your name, email, and message before submitting.');
      return;
    }

    if (PROFILE.email) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`,
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setNotice('Opening your default email client to send this message.');
      return;
    }

    setNotice(
      'Direct form delivery is not connected yet because this is a static portfolio without a verified email or form backend (such as Formspree or EmailJS). You can copy your message below or connect via LinkedIn.',
    );
  };

  const handleCopyDraft = async () => {
    const draft = `From: ${name || 'Visitor'} (${senderEmail || 'no email provided'})\n\n${message}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setNotice('Clipboard access was blocked by the browser.');
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">08 / Contact</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Open to game development collaboration, Unity internship opportunities, and software engineering discussions.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-channels card">
            <h3 className="contact-panel-title">Direct Channels</h3>

            <div className="channel-list">
              <div className="channel-item">
                <div className="channel-icon" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="channel-label">Email</div>
                  {PROFILE.email ? (
                    <a href={`mailto:${PROFILE.email}`} className="channel-value is-link">
                      {PROFILE.email}
                    </a>
                  ) : (
                    <div className="channel-value is-pending">
                      Pending verification (add in <code>src/data/portfolioData.ts</code>)
                    </div>
                  )}
                </div>
              </div>

              <div className="channel-item">
                <div className="channel-icon" aria-hidden="true">
                  <LinkedInIcon size={18} />
                </div>
                <div>
                  <div className="channel-label">LinkedIn</div>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="channel-value is-link"
                  >
                    linkedin.com/in/hebrew-daison-0597a9335
                  </a>
                </div>
              </div>

              <div className="channel-item">
                <div className="channel-icon" aria-hidden="true">
                  <GitHubIcon size={18} />
                </div>
                <div>
                  <div className="channel-label">GitHub</div>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="channel-value is-link"
                  >
                    github.com/{PROFILE.githubUsername}
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-integration-note">
              <AlertCircle size={16} aria-hidden="true" />
              <p>
                {PROFILE.email
                  ? 'Submitting the form opens your default email app pre-filled to send directly. For silent in-page form submissions on GitHub Pages, connect Formspree or EmailJS.'
                  : 'Static sites hosted on GitHub Pages require either a verified mailto: address or a form service (Formspree / EmailJS) to receive submissions directly.'}
              </p>
            </div>
          </div>

          <form className="contact-form card" onSubmit={handleSubmit} noValidate>
            <h3 className="contact-panel-title">Send a Message</h3>

            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                required
              />
            </div>

            {notice && (
              <div className="form-notice" role="status">
                {notice}
              </div>
            )}

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <Send size={16} />
                <span>Send Message</span>
              </button>

              {message.trim().length > 0 && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCopyDraft}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copied ? 'Copied' : 'Copy Draft'}</span>
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
