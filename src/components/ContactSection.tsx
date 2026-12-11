
import { useEffect, useState, type FormEvent } from 'react';
import { Briefcase, Check, Copy, Mail, PlaySquare, Send } from 'lucide-react';
import type { ServiceOption } from '../data/studioData';

interface ContactSectionProps {
  selectedService: ServiceOption;
  onServiceChange: (service: ServiceOption) => void;
}

interface SavedInquiry {
  id: string;
  name: string;
  email: string;
  service: ServiceOption;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'sanu_builds_inquiries_v1';
const CONTACT_EMAIL = 'sanusinghseller@gmail.com';

const SERVICE_OPTIONS: ServiceOption[] = [
  'Android App Development',
  'Website Development',
  '3D Animation',
  '3D Product Modeling',
  'AI Agents & Automation',
  'General Inquiry',
];

export function ContactSection({
  selectedService,
  onServiceChange,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  const [submitting, setSubmitting] = useState(false);

  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [recentInquiries, setRecentInquiries] = useState<SavedInquiry[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);

      if (raw) {
        const parsed = JSON.parse(raw) as SavedInquiry[];

        if (Array.isArray(parsed)) {
          setRecentInquiries(parsed.slice(0, 3));
        }
      }
    } catch {
      // Ignore malformed local storage
    }
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);

      setTimeout(() => {
        setCopiedEmail(false);
      }, 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    const nextErrors: {
      name?: string;
      email?: string;
      message?: string;
    } = {};

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (trimmedMessage.length < 10) {
      nextErrors.message =
        'Please provide at least 10 characters about your project.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (submitting) return;

    setSubmitting(true);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${CONTACT_EMAIL}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            service: selectedService,
            message: trimmedMessage,
            _subject: `New SANU BUILDS Inquiry - ${selectedService}`,
            _template: 'table',
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Email service returned ${response.status}`);
      }

      const result = await response.json();

      if (String(result.success).toLowerCase() !== 'true') {
        throw new Error(result.message || 'Email submission failed.');
      }

      const entry: SavedInquiry = {
        id: `inq_${Date.now()}`,
        name: trimmedName,
        email: trimmedEmail,
        service: selectedService,
        message: trimmedMessage,
        submittedAt: new Date().toISOString(),
      };

      const updated = [entry, ...recentInquiries].slice(0, 3);

      setRecentInquiries(updated);

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore local storage errors
      }

      setName('');
      setEmail('');
      setMessage('');
      setErrors({});

      setFeedback({
        type: 'success',
        text: `Thank you ${trimmedName}! Your inquiry has been submitted successfully. We will follow up at ${trimmedEmail}.`,
      });
    } catch (error) {
      console.error('Inquiry submission error:', error);

      setFeedback({
        type: 'error',
        text: 'Your inquiry could not be sent. Please try again or contact us directly by email.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-background">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left: Direct Contact & Social Links */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="font-label text-xs font-semibold tracking-wider text-lime-accent">
                CONTACT
              </span>

              <h2 className="font-headline text-3xl md:text-[40px] md:leading-[1.15] font-semibold tracking-tight text-on-surface text-balance">
                Let&apos;s Build Something Together.
              </h2>

              <p className="font-body text-[15px] leading-relaxed text-on-surface-variant text-pretty">
                Share your scope, timeline, or technical question. Send a project brief directly
                below or reach out immediately by email.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-lime-accent-container text-on-lime-accent-container font-label text-sm font-semibold transition-colors duration-150 hover:bg-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-surface text-on-surface border border-outline-variant font-label text-xs font-semibold transition-colors duration-150 hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-lime-accent" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://youtube.com/@sanubuilds"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface text-on-surface border border-outline-variant font-label text-sm font-semibold transition-colors duration-150 hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
                >
                  <PlaySquare className="w-4 h-4" aria-hidden="true" />
                  <span>YouTube</span>
                </a>

                <a
                  href="https://in.linkedin.com/in/sanu-singh-821017423/en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface text-on-surface border border-outline-variant font-label text-sm font-semibold transition-colors duration-150 hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
                >
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {recentInquiries.length > 0 && (
              <div className="pt-4 border-t border-outline-variant flex flex-col gap-2">
                <span className="font-label text-xs font-semibold text-on-surface-variant">
                  Recent inquiry log (this browser)
                </span>

                <div className="flex flex-col gap-2">
                  {recentInquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="flex items-center justify-between gap-3 py-2 border-b border-outline-variant/60 text-xs"
                    >
                      <span className="font-medium text-on-surface truncate">
                        {inq.service}
                      </span>

                      <span className="font-mono text-on-surface-variant tabular-nums shrink-0">
                        {inq.submittedAt.slice(0, 10)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 md:p-8 rounded-2xl bg-surface border border-outline-variant flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-semibold text-on-surface">
                    Full name
                  </span>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);

                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full px-4 py-3 rounded-lg bg-surface border text-on-surface placeholder:text-outline font-body text-[15px] focus:outline-none focus:ring-1 ${
                      errors.name
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-outline-variant focus:border-primary focus:ring-primary'
                    }`}
                  />

                  {errors.name && (
                    <span
                      id="contact-name-error"
                      role="alert"
                      className="font-label text-xs text-error"
                    >
                      {errors.name}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-semibold text-on-surface">
                    Email address
                  </span>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);

                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`w-full px-4 py-3 rounded-lg bg-surface border text-on-surface placeholder:text-outline font-body text-[15px] focus:outline-none focus:ring-1 ${
                      errors.email
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-outline-variant focus:border-primary focus:ring-primary'
                    }`}
                  />

                  {errors.email && (
                    <span
                      id="contact-email-error"
                      role="alert"
                      className="font-label text-xs text-error"
                    >
                      {errors.email}
                    </span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-sm font-semibold text-on-surface">
                  Service needed
                </span>

                <select
                  id="contact-service"
                  name="service"
                  value={selectedService}
                  onChange={(e) => onServiceChange(e.target.value as ServiceOption)}
                  className="w-full px-4 py-3 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-[15px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-sm font-semibold text-on-surface">
                  Project details
                </span>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);

                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Tell me what you are building, your goals, and timeline..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full px-4 py-3 rounded-lg bg-surface border text-on-surface placeholder:text-outline font-body text-[15px] focus:outline-none focus:ring-1 ${
                    errors.message
                      ? 'border-error focus:border-error focus:ring-error'
                      : 'border-outline-variant focus:border-primary focus:ring-primary'
                  }`}
                />

                {errors.message && (
                  <span
                    id="contact-message-error"
                    role="alert"
                    className="font-label text-xs text-error"
                  >
                    {errors.message}
                  </span>
                )}
              </label>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`p-4 rounded-lg border font-body text-sm ${
                    feedback.type === 'success'
                      ? 'bg-lime-accent-container text-on-lime-accent-container border-lime-accent'
                      : 'bg-error-container text-on-error-container border-error'
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="font-label text-xs text-on-surface-variant">
                  Direct studio brief · Replies within 24 hours
                </span>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-primary text-on-primary font-label text-sm font-semibold transition-colors duration-150 hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent focus-visible:ring-offset-2 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  <span>{submitting ? 'Sending...' : 'Send message'}</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
