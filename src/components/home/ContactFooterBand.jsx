import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../../data/portfolio';
import {
  TAP_SCALE,
  TAP_TRANSITION,
  TOAST_TRANSITION,
} from '../../utils/motion';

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
          <motion.button
            id="footer-copy-email-btn"
            type="button"
            onClick={onCopyEmail}
            whileTap={TAP_SCALE}
            transition={TAP_TRANSITION}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              {isCopied ? 'check' : 'content_copy'}
            </span>
            <span>{PROFILE.email}</span>
          </motion.button>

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

      <div className="mt-gutter-xl pt-gutter-md border-t border-outline flex flex-wrap items-center justify-between gap-gutter-md min-h-[36px]">
        <span className="font-label text-label-sm uppercase text-on-surface-variant">
          © 2026 SETHAN G
        </span>
        <AnimatePresence>
          {isCopied && (
            <motion.span
              id="copy-toast"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={TOAST_TRANSITION}
              className="px-gutter-sm py-gutter-xs rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase inline-block"
            >
              Email copied to clipboard
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </footer>
  );
}
