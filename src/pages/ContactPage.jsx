import { useCallback, useEffect, useRef, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { PROFILE } from '../data/portfolio';

// Live Formspree endpoint delivering submissions directly to sethan.bug@gmail.com.
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mzegaayr';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const { openResume } = useOutletContext();

  const [isCopied, setIsCopied] = useState(false);
  const copyTimerRef = useRef(null);

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(() => {
    const email = PROFILE.email;

    const fallbackCopy = () => {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        // Ignore clipboard fallback failures in restricted environments
      }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    setIsCopied(true);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => {
      setIsCopied(false);
      copyTimerRef.current = null;
    }, 2500);
  }, []);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = 'Enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    const senderName = formData.name.trim();
    const isPlaceholderEndpoint = FORMSPREE_ENDPOINT.includes('YOUR_FORMSPREE_ID');

    try {
      if (!isPlaceholderEndpoint) {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: senderName,
            email: formData.email.trim(),
            message: formData.message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error('Submission could not be delivered. Please try again or email directly.');
        }
      }

      setSubmittedName(senderName);
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to send right now. Please email sethan.bug@gmail.com directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetConfirmation = () => {
    setSubmittedName('');
    setSubmitError('');
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Header Band */}
      <section className="border-b border-outline p-gutter-lg lg:p-gutter-xl hero-aura">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-md uppercase text-primary block mb-gutter-xs">
              [04] DIRECT CHANNEL
            </span>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Get in Touch
            </h1>
            <p className="font-body text-body-md text-on-surface-variant mt-gutter-xs max-w-prose">
              Open for AI, Data Science &amp; Cybersecurity internships, engineering roles, and technical collaborations.
            </p>
          </div>

          <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full border border-outline-strong bg-surface-container font-label text-label-sm uppercase text-on-surface self-start md:self-auto">
            <span
              className="w-2 h-2 rounded-full bg-success inline-block"
              aria-hidden="true"
            />
            <span>RESPONSE WINDOW: &lt; 24H</span>
          </span>
        </div>
      </section>

      {/* 2-Column Stitch Instrument Cards */}
      <section className="flex-1 p-gutter-lg lg:p-gutter-xl">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Direct Contact Instrument Card */}
          <div className="xl:col-span-5">
            <div className="relative p-gutter-sm rounded-lg bg-surface-container border border-outline-strong">
              <span
                className="absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-primary pointer-events-none"
                aria-hidden="true"
              />
              <span
                className="absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-primary pointer-events-none"
                aria-hidden="true"
              />
              <span
                className="absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-primary pointer-events-none"
                aria-hidden="true"
              />
              <span
                className="absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-primary pointer-events-none"
                aria-hidden="true"
              />

              <div className="rounded-md overflow-hidden border border-outline bg-surface-container-low">
                <div className="px-gutter-lg py-gutter-md bg-surface-container border-b border-outline flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase text-primary">
                    DIRECT CHANNELS // VERIFIED
                  </span>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    TAMIL NADU, IN
                  </span>
                </div>

                <div className="p-gutter-lg flex flex-col gap-gutter-md">
                  {/* Email Tile with Copy Button + Toast */}
                  <div className="p-gutter-md rounded-md bg-surface border border-outline-strong flex flex-col gap-gutter-sm">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                      <div className="min-w-0">
                        <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                          DIRECT EMAIL
                        </span>
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="font-title text-title-md text-on-surface hover:text-primary transition-colors block mt-gutter-xs break-all"
                        >
                          {PROFILE.email}
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-sm bg-surface-container border border-outline-strong font-label text-label-md uppercase text-on-surface hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <span
                          className="material-symbols-outlined text-title-md text-primary"
                          aria-hidden="true"
                        >
                          {isCopied ? 'check' : 'content_copy'}
                        </span>
                        <span>{isCopied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>

                    <div
                      id="contact-copy-toast"
                      role="status"
                      aria-live="polite"
                      hidden={!isCopied}
                      className="px-gutter-sm py-gutter-xs rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase"
                    >
                      Copied {PROFILE.email} to clipboard
                    </div>
                  </div>

                  {/* GitHub Tile */}
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-gutter-md rounded-md bg-surface border border-outline-strong hover:border-primary flex items-center justify-between gap-gutter-md transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                        GITHUB
                      </span>
                      <span className="font-title text-title-md text-on-surface block mt-gutter-xs truncate">
                        github.com/sethan-hash
                      </span>
                    </div>
                    <span
                      className="material-symbols-outlined text-title-lg text-primary shrink-0"
                      aria-hidden="true"
                    >
                      arrow_outward
                    </span>
                  </a>

                  {/* LinkedIn Tile */}
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-gutter-md rounded-md bg-surface border border-outline-strong hover:border-primary flex items-center justify-between gap-gutter-md transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                        LINKEDIN
                      </span>
                      <span className="font-title text-title-md text-on-surface block mt-gutter-xs truncate">
                        linkedin.com/in/sethan-g-546357270
                      </span>
                    </div>
                    <span
                      className="material-symbols-outlined text-title-lg text-primary shrink-0"
                      aria-hidden="true"
                    >
                      arrow_outward
                    </span>
                  </a>

                  {/* View / Download Resume Button */}
                  <button
                    type="button"
                    onClick={openResume}
                    className="w-full p-gutter-md rounded-md bg-primary text-on-primary flex items-center justify-between hover:bg-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="text-left">
                      <span className="font-label text-label-sm uppercase block opacity-80">
                        CURRICULUM VITAE
                      </span>
                      <span className="font-title text-title-md block mt-gutter-xs">
                        View / Download Resume
                      </span>
                    </div>
                    <span
                      className="material-symbols-outlined text-headline-lg"
                      aria-hidden="true"
                    >
                      description
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dark-Styled Contact Form Instrument Card */}
          <div className="xl:col-span-7">
            <div className="relative p-gutter-sm rounded-lg bg-surface-container border border-outline-strong">
              <span
                className="absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-primary pointer-events-none"
                aria-hidden="true"
              />
              <span
                className="absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-primary pointer-events-none"
                aria-hidden="true"
              />
              <span
                className="absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-primary pointer-events-none"
                aria-hidden="true"
              />
              <span
                className="absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-primary pointer-events-none"
                aria-hidden="true"
              />

              <div className="rounded-md overflow-hidden border border-outline bg-surface">
                <div className="px-gutter-lg py-gutter-md bg-surface-container border-b border-outline flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase text-primary">
                    MESSAGE DISPATCH // FORM
                  </span>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    DIRECT INQUIRY
                  </span>
                </div>

                <div className="p-gutter-lg lg:p-gutter-xl">
                  {submittedName ? (
                    <div
                      role="status"
                      aria-live="polite"
                      className="p-gutter-lg rounded-md bg-surface-container-low border border-outline-strong space-y-gutter-md"
                    >
                      <div className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-surface-container border border-outline-strong font-label text-label-sm uppercase text-on-surface">
                        <span
                          className="w-2 h-2 rounded-full bg-success inline-block"
                          aria-hidden="true"
                        />
                        <span>MESSAGE SENT</span>
                      </div>

                      <h2 className="font-headline text-headline-lg-mobile text-on-surface">
                        Thanks, {submittedName}.
                      </h2>

                      <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                        Your message has been logged for Sethan G ({PROFILE.email}). I typically respond within 24 hours.
                      </p>

                      <div className="pt-gutter-sm">
                        <button
                          type="button"
                          onClick={handleResetConfirmation}
                          className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-sm bg-surface-container text-on-surface border border-outline-strong font-label text-label-lg uppercase hover:border-primary hover:text-primary transition-colors"
                        >
                          <span
                            className="material-symbols-outlined text-title-md"
                            aria-hidden="true"
                          >
                            refresh
                          </span>
                          <span>Send Another Message</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form
                      action={FORMSPREE_ENDPOINT}
                      method="POST"
                      noValidate
                      onSubmit={handleSubmit}
                      className="space-y-gutter-lg"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="font-label text-label-sm uppercase text-on-surface-variant block mb-gutter-xs"
                          >
                            NAME
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            required
                            value={formData.name}
                            onChange={handleFieldChange}
                            placeholder="Your full name"
                            aria-invalid={Boolean(errors.name)}
                            className="w-full px-gutter-md py-gutter-sm rounded-sm bg-surface-container-low border border-outline-strong text-on-surface font-body text-body-md placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                          />
                          {errors.name && (
                            <p
                              role="alert"
                              className="font-label text-label-sm uppercase text-primary mt-gutter-xs"
                            >
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="font-label text-label-sm uppercase text-on-surface-variant block mb-gutter-xs"
                          >
                            EMAIL
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            value={formData.email}
                            onChange={handleFieldChange}
                            placeholder="you@email.com"
                            aria-invalid={Boolean(errors.email)}
                            className="w-full px-gutter-md py-gutter-sm rounded-sm bg-surface-container-low border border-outline-strong text-on-surface font-body text-body-md placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                          />
                          {errors.email && (
                            <p
                              role="alert"
                              className="font-label text-label-sm uppercase text-primary mt-gutter-xs"
                            >
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="font-label text-label-sm uppercase text-on-surface-variant block mb-gutter-xs"
                        >
                          MESSAGE
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={5}
                          required
                          value={formData.message}
                          onChange={handleFieldChange}
                          placeholder="Share role details, project scope, or collaboration ideas..."
                          aria-invalid={Boolean(errors.message)}
                          className="w-full px-gutter-md py-gutter-sm rounded-sm bg-surface-container-low border border-outline-strong text-on-surface font-body text-body-md placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-y"
                        />
                        {errors.message && (
                          <p
                            role="alert"
                            className="font-label text-label-sm uppercase text-primary mt-gutter-xs"
                          >
                            {errors.message}
                          </p>
                        )}
                      </div>

                      {submitError && (
                        <div
                          role="alert"
                          className="p-gutter-md rounded-sm bg-surface-container-low border border-primary font-label text-label-sm uppercase text-primary"
                        >
                          {submitError}
                        </div>
                      )}

                      <div className="pt-gutter-md border-t border-outline flex flex-wrap items-center justify-between gap-gutter-md">
                        <span className="font-label text-label-sm uppercase text-on-surface-variant">
                          DELIVERS TO {PROFILE.email}
                        </span>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-primary-hover transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          <span
                            className="material-symbols-outlined text-title-md"
                            aria-hidden="true"
                          >
                            send
                          </span>
                          <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
