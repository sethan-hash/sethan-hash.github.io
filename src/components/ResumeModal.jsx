import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MECHANICAL_EASE,
  MODAL_TRANSITION,
  TAP_SCALE,
  TAP_TRANSITION,
} from '../utils/motion';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="resume-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: MECHANICAL_EASE }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 bg-surface/80 flex items-center justify-center p-gutter-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={MODAL_TRANSITION}
            className="bg-surface-container border border-outline-strong rounded-lg max-w-2xl w-full p-gutter-xl"
          >
            <div className="flex items-center justify-between pb-gutter-md border-b border-outline">
              <h2
                id="resume-modal-title"
                className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface"
              >
                Resume — Sethan G
              </h2>
              <button
                id="close-resume-btn"
                type="button"
                onClick={onClose}
                aria-label="Close resume modal"
                className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-surface-container-low text-on-surface border border-outline-strong hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="material-symbols-outlined text-title-md">close</span>
              </button>
            </div>

            <div className="py-gutter-lg space-y-gutter-md">
              <p className="font-body text-body-md text-on-surface-variant">
                B.Tech AI &amp; DS at SRIT · 7.6 CGPA · Certified in Google Cybersecurity &amp; IBM Career Education (Clean Coding · DevOps, Agile &amp; Design Thinking).
              </p>
              <div className="p-gutter-md rounded-sm bg-surface-container-low border border-outline font-label text-label-sm uppercase text-primary tabular-nums">
                PDF: SETHAN_G_RESUME.PDF · /RESUME.PDF
              </div>
            </div>

            <div className="pt-gutter-md border-t border-outline flex flex-wrap justify-end gap-gutter-md">
              <button
                id="modal-close-secondary"
                type="button"
                onClick={onClose}
                className="px-gutter-lg py-gutter-sm rounded-sm bg-surface-container-low text-on-surface border border-outline-strong font-label text-label-lg uppercase hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Close
              </button>
              <motion.a
                href={`${import.meta.env.BASE_URL}resume.pdf`}
                download="Sethan_G_Resume.pdf"
                whileTap={TAP_SCALE}
                transition={TAP_TRANSITION}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  download
                </span>
                <span>Download PDF</span>
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
