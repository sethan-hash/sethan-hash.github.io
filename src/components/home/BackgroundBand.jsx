import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  CERTIFICATIONS_AND_HACKATHONS,
  EDUCATION_RECORDS,
} from '../../data/portfolio';
import {
  LAYOUT_TRANSITION,
  MECHANICAL_EASE,
  SCROLL_REVEAL,
} from '../../utils/motion';

const BACKGROUND_TABS = [
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
];

export default function BackgroundBand() {
  const [activeTab, setActiveTab] = useState('certifications');

  return (
    <motion.section
      id="background"
      {...SCROLL_REVEAL}
      className="border-b border-outline p-gutter-lg lg:p-gutter-xl"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg">
        <div>
          <span className="font-label text-label-md uppercase text-primary block mb-gutter-xs">
            [03] BACKGROUND &amp; CREDENTIALS
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Credentials &amp; Education
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Background sections"
          className="inline-flex flex-wrap p-gutter-xs rounded-md bg-surface-container border border-outline-strong self-start md:self-auto gap-gutter-xs"
        >
          {BACKGROUND_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`tab-${tab.id}`}
                type="button"
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-gutter-md py-gutter-xs rounded-sm font-label text-label-md uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isSelected
                    ? 'text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="band03-active-tab-pill"
                    transition={LAYOUT_TRANSITION}
                    className="absolute inset-0 rounded-sm bg-primary"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'certifications' ? (
          <motion.div
            key="certifications"
            role="tabpanel"
            id="panel-certifications"
            aria-labelledby="tab-certifications"
            tabIndex={0}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: MECHANICAL_EASE }}
            className={`grid grid-cols-1 ${
              CERTIFICATIONS_AND_HACKATHONS.length >= 3
                ? 'lg:grid-cols-3'
                : CERTIFICATIONS_AND_HACKATHONS.length === 2
                  ? 'md:grid-cols-2'
                  : ''
            } gap-gutter-lg`}
          >
            {CERTIFICATIONS_AND_HACKATHONS.map((entry) => (
              <div
                key={entry.id}
                className="p-gutter-lg rounded-md bg-surface-container-low border border-outline-strong hover:border-primary/50 transition-colors duration-200"
              >
                <div className="flex items-center justify-between gap-gutter-sm pb-gutter-md border-b border-outline">
                  <span className="font-label text-label-md uppercase text-primary tabular-nums">
                    {entry.tagLeft}
                  </span>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {entry.tagRight}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface mt-gutter-md">
                  {entry.title}
                </h3>
                <span className="font-label text-label-sm uppercase text-on-surface-variant block mt-gutter-xs">
                  {entry.subtitle}
                </span>
                <ul className="mt-gutter-md space-y-gutter-xs font-body text-body-md text-on-surface-variant list-disc pl-gutter-lg">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="education"
            role="tabpanel"
            id="panel-education"
            aria-labelledby="tab-education"
            tabIndex={0}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: MECHANICAL_EASE }}
            className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg"
          >
            {EDUCATION_RECORDS.map((entry) => (
              <div
                key={entry.id}
                className="p-gutter-lg rounded-md bg-surface-container-low border border-outline-strong hover:border-primary/50 transition-colors duration-200"
              >
                <div className="flex items-center justify-between gap-gutter-sm pb-gutter-md border-b border-outline">
                  <span className="font-label text-label-md uppercase text-primary tabular-nums">
                    {entry.tagLeft}
                  </span>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant tabular-nums">
                    {entry.tagRight}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface mt-gutter-md">
                  {entry.title}
                </h3>
                <span className="font-label text-label-sm uppercase text-on-surface-variant block mt-gutter-xs">
                  {entry.subtitle}
                </span>
                {entry.description && (
                  <p className="font-body text-body-md text-on-surface-variant mt-gutter-sm">
                    {entry.description}
                  </p>
                )}
                {entry.bullets && (
                  <ul className="mt-gutter-md space-y-gutter-xs font-body text-body-md text-on-surface-variant list-disc pl-gutter-lg tabular-nums">
                    {entry.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Ledger Link */}
      <div className="mt-gutter-lg pt-gutter-md border-t border-outline flex flex-wrap items-center justify-between gap-gutter-md">
        <span className="font-label text-label-sm uppercase text-on-surface-variant">
          ACADEMIC &amp; CREDENTIAL LEDGER
        </span>
        <Link
          to="/about"
          className="inline-flex items-center gap-gutter-xs font-label text-label-lg uppercase text-primary hover:underline"
        >
          <span>Full Background</span>
          <span
            className="material-symbols-outlined text-title-md"
            aria-hidden="true"
          >
            arrow_forward
          </span>
        </Link>
      </div>
    </motion.section>
  );
}
