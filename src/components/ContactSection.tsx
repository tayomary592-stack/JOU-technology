import { useState, type FormEvent } from 'react';
import { CONTACT_EMAIL, SERVICES } from '../data/siteData';

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface SubmissionStatus {
  type: 'smtp' | 'formsubmit' | 'activation' | 'mailto';
  service: string;
  mailtoHref?: string;
}

export default function ContactSection({
  selectedService,
  onServiceChange,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submissionStatus, setSubmissionStatus] =
    useState<SubmissionStatus | null>(null);

  const buildMailtoHref = (
    name: string,
    senderEmail: string,
    service: string,
    bodyText: string
  ) => {
    const subject = encodeURIComponent(`[J.O.U Inquiry] ${service} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\nService of Interest: ${service}\n\nMessage:\n${bodyText}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setSubmissionStatus(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (!trimmedMessage) {
      setErrorMessage('Please tell us a bit about your project or requirements.');
      return;
    }

    setIsSubmitting(true);

    const fetchWithTimeout = async (
      url: string,
      options: RequestInit,
      timeoutMs = 5000
    ) => {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), timeoutMs);
      try {
        return await fetch(url, { ...options, signal: controller.signal });
      } finally {
        window.clearTimeout(timer);
      }
    };

    try {
      let apiData: {
        ok?: boolean;
        delivered?: boolean;
        activationSent?: boolean;
        configured?: boolean;
        error?: string;
      } = {};

      try {
        const apiRes = await fetchWithTimeout(
          '/api/contact',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fullName: trimmedName,
              email: trimmedEmail,
              service: selectedService,
              message: trimmedMessage,
            }),
          },
          5000
        );

        apiData = (await apiRes.json().catch(() => ({}))) as typeof apiData;

        if (!apiRes.ok) {
          setErrorMessage(
            apiData.error || 'Unable to send your message. Please try again.'
          );
          return;
        }

        if (apiData.delivered) {
          setSubmissionStatus({ type: 'smtp', service: selectedService });
          setFullName('');
          setEmail('');
          setMessage('');
          return;
        }
      } catch {
        // Proceed to browser-side FormSubmit relay if server endpoint times out
      }

      // If client-side Web3Forms access key is configured, submit directly from browser
      const web3formsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
      if (web3formsKey) {
        try {
          const w3Res = await fetchWithTimeout(
            'https://api.web3forms.com/submit',
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
              },
              body: JSON.stringify({
                access_key: web3formsKey,
                name: trimmedName,
                email: trimmedEmail,
                service: selectedService,
                message: trimmedMessage,
                subject: `[J.O.U Inquiry] ${selectedService} — ${trimmedName}`,
                replyto: trimmedEmail,
              }),
            },
            6000
          );

          const w3Data = (await w3Res.json().catch(() => ({}))) as {
            success?: boolean;
            message?: string;
          };

          if (w3Res.ok && w3Data.success) {
            setSubmissionStatus({
              type: 'formsubmit',
              service: selectedService,
            });
            setFullName('');
            setEmail('');
            setMessage('');
            return;
          }

          setErrorMessage(
            w3Data.message ||
              'Web3Forms could not deliver the message. Please verify your access key.'
          );
          return;
        } catch {
          // Fall through to FormSubmit / email app fallback
        }
      }

      // Attempt browser-side FormSubmit relay to CONTACT_EMAIL (with 6s timeout)
      try {
        const fsRes = await fetchWithTimeout(
          `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_EMAIL)}`,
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
              _subject: `[J.O.U Inquiry] ${selectedService} — ${trimmedName}`,
              _replyto: trimmedEmail,
              _template: 'table',
            }),
          },
          6000
        );

        const fsData = (await fsRes.json().catch(() => ({}))) as {
          success?: boolean | string;
          message?: string;
        };

        if (
          fsRes.ok &&
          (fsData.success === true || fsData.success === 'true')
        ) {
          setSubmissionStatus({
            type: 'formsubmit',
            service: selectedService,
          });
          setFullName('');
          setEmail('');
          setMessage('');
          return;
        }

        if (
          fsRes.ok &&
          typeof fsData.message === 'string' &&
          (fsData.message.toLowerCase().includes('activat') ||
            fsData.message.toLowerCase().includes('confirm'))
        ) {
          setSubmissionStatus({
            type: 'activation',
            service: selectedService,
            mailtoHref: buildMailtoHref(
              trimmedName,
              trimmedEmail,
              selectedService,
              trimmedMessage
            ),
          });
          setFullName('');
          setEmail('');
          setMessage('');
          return;
        }
      } catch {
        // Network or timeout — fall through to direct email app fallback
      }

      setSubmissionStatus({
        type: 'mailto',
        service: selectedService,
        mailtoHref: buildMailtoHref(
          trimmedName,
          trimmedEmail,
          selectedService,
          trimmedMessage
        ),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-gradient-to-b from-[#F4FAF2] to-[#E9F6E5] py-section-sm md:py-section-lg border-t border-[#9EDB90]"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-mono text-mono-md text-[#2D8D25]">
            GET IN TOUCH
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Contact J.O.U Technologies International Ltd.
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Tell us about your project or technical requirements. Our team will
            respond promptly to schedule an introductory discussion.
          </p>

          <div className="flex flex-col gap-3 pt-gutter-xs">
            <div className="flex items-start gap-gutter-sm p-3.5 rounded-md bg-gradient-to-r from-[#E6F7E2] to-[#F2FBF0] border border-[#8AD67B] shadow-xs">
              <div className="w-10 h-10 rounded bg-[#2D8D25] text-white flex items-center justify-center shrink-0 shadow-xs">
                <span
                  className="material-symbols-outlined text-title-lg"
                  aria-hidden="true"
                >
                  mail
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-body text-label-md text-[#164A12]">
                  Email
                </span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-body text-body-md text-[#1E6B18] hover:text-[#2D8D25] underline-offset-2 hover:underline break-all font-medium"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm p-3.5 rounded-md bg-gradient-to-r from-[#E6F7E2] to-[#F2FBF0] border border-[#8AD67B] shadow-xs">
              <div className="w-10 h-10 rounded bg-[#2D8D25] text-white flex items-center justify-center shrink-0 shadow-xs">
                <span
                  className="material-symbols-outlined text-title-lg"
                  aria-hidden="true"
                >
                  call
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-body text-label-md text-[#164A12]">
                  Phone
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  +000 000 000 0000 (placeholder)
                </span>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm p-3.5 rounded-md bg-gradient-to-r from-[#E6F7E2] to-[#F2FBF0] border border-[#8AD67B] shadow-xs">
              <div className="w-10 h-10 rounded bg-[#2D8D25] text-white flex items-center justify-center shrink-0 shadow-xs">
                <span
                  className="material-symbols-outlined text-title-lg"
                  aria-hidden="true"
                >
                  location_on
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-body text-label-md text-[#164A12]">
                  Office Address
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Corporate Office Address Placeholder
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-gutter-xl rounded-lg bg-white border-2 border-[#7ACB6A] border-t-4 border-t-[#2D8D25] shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-md mb-gutter-lg border-b border-[#CBEEC3]">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="w-2.5 h-2.5 rounded-full bg-[#41A328]"
                aria-hidden="true"
              />
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                Send Us a Message
              </h3>
            </div>
            <span className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-[#E6F7E2] border border-[#8AD67B] font-mono text-label-sm text-[#1E6B18]">
              24h Response
            </span>
          </div>

          <form
            id="contact-form"
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-gutter-lg"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-light-on-surface">
                  Full Name
                </span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (submissionStatus) setSubmissionStatus(null);
                  }}
                  placeholder="Your full name"
                  className="w-full px-gutter-md py-2.5 rounded border border-[#B4E3AA] bg-[#F7FCF6] font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:bg-white focus:border-[#2D8D25] focus:ring-1 focus:ring-[#2D8D25] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-light-on-surface">
                  Email Address
                </span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-title-md text-[#2D8D25] absolute left-3 pointer-events-none"
                  >
                    mail
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (submissionStatus) setSubmissionStatus(null);
                    }}
                    placeholder="you@company.com"
                    inputMode="email"
                    className="w-full pl-10 pr-gutter-md py-2.5 rounded border border-[#B4E3AA] bg-[#F7FCF6] font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:bg-white focus:border-[#2D8D25] focus:ring-1 focus:ring-[#2D8D25] focus:outline-none"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md text-light-on-surface">
                Service of Interest
              </span>
              <select
                value={selectedService}
                onChange={(e) => {
                  onServiceChange(e.target.value);
                  if (submissionStatus) setSubmissionStatus(null);
                }}
                className="w-full px-gutter-md py-2.5 rounded border border-[#B4E3AA] bg-[#F7FCF6] font-body text-body-md text-light-on-surface focus:bg-white focus:border-[#2D8D25] focus:ring-1 focus:ring-[#2D8D25] focus:outline-none"
              >
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md text-light-on-surface">
                Message
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (submissionStatus) setSubmissionStatus(null);
                }}
                placeholder="Tell us about your goals, timeline, and project scope..."
                className="w-full px-gutter-md py-2.5 rounded border border-[#B4E3AA] bg-[#F7FCF6] font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:bg-white focus:border-[#2D8D25] focus:ring-1 focus:ring-[#2D8D25] focus:outline-none"
              />
            </label>

            {errorMessage && (
              <div
                role="alert"
                className="p-gutter-md rounded bg-light-error-container text-light-on-error-container font-body text-body-sm"
              >
                {errorMessage}
              </div>
            )}

            <div className="flex items-center justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-gradient-to-r from-[#2D8D25] to-[#41A328] text-white font-body font-semibold text-label-lg shadow-sm hover:brightness-105 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D8D25] transition-all duration-state-change ease-state-change whitespace-nowrap"
              >
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  send
                </span>
              </button>
            </div>

            {submissionStatus && (
              <div
                id="form-confirmation"
                role="status"
                className="p-gutter-md rounded bg-light-secondary-container text-light-on-secondary-container font-body text-body-md flex flex-col gap-gutter-sm"
              >
                {submissionStatus.type === 'smtp' && (
                  <span>
                    Thank you! Your inquiry for{' '}
                    <strong className="font-semibold">
                      {submissionStatus.service}
                    </strong>{' '}
                    has been sent directly to{' '}
                    <strong className="font-semibold">{CONTACT_EMAIL}</strong>.
                  </span>
                )}
                {submissionStatus.type === 'formsubmit' && (
                  <span>
                    Thank you! Your inquiry for{' '}
                    <strong className="font-semibold">
                      {submissionStatus.service}
                    </strong>{' '}
                    has been sent to{' '}
                    <strong className="font-semibold">{CONTACT_EMAIL}</strong>.
                  </span>
                )}
                {submissionStatus.type === 'activation' && (
                  <span>
                    One-time email activation sent to{' '}
                    <strong className="font-semibold">{CONTACT_EMAIL}</strong>!
                    Please check your inbox (or spam folder) and click{' '}
                    <strong className="font-semibold">Activate Form</strong>{' '}
                    so all inquiries arrive directly in your inbox.
                  </span>
                )}
                {submissionStatus.type === 'mailto' && (
                  <>
                    <span>
                      Your message for{' '}
                      <strong className="font-semibold">
                        {submissionStatus.service}
                      </strong>{' '}
                      is ready to send to{' '}
                      <strong className="font-semibold">{CONTACT_EMAIL}</strong>.
                    </span>
                    {submissionStatus.mailtoHref && (
                      <a
                        href={submissionStatus.mailtoHref}
                        className="inline-flex items-center gap-gutter-xs self-start px-gutter-md py-2 rounded bg-light-secondary text-light-on-secondary font-body text-label-lg hover:bg-[#23711D] transition-colors"
                      >
                        <span>Open in Email App</span>
                        <span
                          className="material-symbols-outlined text-title-md"
                          aria-hidden="true"
                        >
                          open_in_new
                        </span>
                      </a>
                    )}
                  </>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
