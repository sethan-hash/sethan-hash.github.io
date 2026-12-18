import { PROFILE } from '../../data/portfolio';

export default function ContactFooterBand({ isCopied, onCopyEmail }) {
  return (
    <footer
      id="contact"
      className="p-gutter-lg lg:p-gutter-xl bg-surface-container-low"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
        <div className="md:col-span-7">
          <span className="font-label text-label-md uppercase text-primary block mb-gutter-xs">
            [04] RECRUITER &amp; COLLABORATION CONTACT
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Let&apos;s connect on AI, Data Science &amp; Security roles.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-gutter-xs">
            Open for internships, AI &amp; cybersecurity engineering roles, and technical collaborations.
          </p>
        </div>

        <div className="md:col-span-5 flex flex-wrap md:justify-end gap-gutter-md">
          <button
            id="footer-copy-email-btn"
            type="button"
            onClick={onCopyEmail}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              {isCopied ? 'check' : 'content_copy'}
            </span>
            <span>{PROFILE.email}</span>
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-sm bg-surface-container text-on-surface border border-outline-strong font-label text-label-lg uppercase hover:border-primary transition-colors"
          >
            GitHub
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-sm bg-surface-container text-on-surface border border-outline-strong font-label text-label-lg uppercase hover:border-primary transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="mt-gutter-xl pt-gutter-md border-t border-outline flex flex-wrap items-center justify-between gap-gutter-md">
        <span className="font-label text-label-sm uppercase text-on-surface-variant">
          © 2026 SETHAN G
        </span>
        <span
          id="copy-toast"
          role="status"
          aria-live="polite"
          hidden={!isCopied}
          className="px-gutter-sm py-gutter-xs rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase"
        >
          Email copied to clipboard
        </span>
      </div>
    </footer>
  );
}
