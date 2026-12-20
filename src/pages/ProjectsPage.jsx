import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CASE_STUDIES } from '../data/projects';
import HudReticles from '../components/HudReticles';
import VideoDemoPlayer from '../components/VideoDemoPlayer';
import {
  MECHANICAL_EASE,
  SCROLL_REVEAL,
  TAP_SCALE,
  TAP_TRANSITION,
} from '../utils/motion';

function CaseStudyCard({ project, index }) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = `${project.id}-overview-panel`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.28, delay: index * 0.06, ease: MECHANICAL_EASE }}
      className="group relative p-gutter-sm rounded-lg bg-surface-container border border-outline-strong hover:border-primary/70 transition-all duration-200"
    >
      <HudReticles />

      <div className="rounded-md overflow-hidden border border-outline bg-surface-container-low">
        {/* Card Eyebrow Bar */}
        <div className="px-gutter-lg py-gutter-md bg-surface-container border-b border-outline flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase text-primary tabular-nums">
              <span
                className="w-2 h-2 rounded-full bg-primary inline-block"
                aria-hidden="true"
              />
              <span>{project.code}</span>
            </span>
            {project.domainTags.map((tag) => (
              <span
                key={tag}
                className="px-gutter-sm py-gutter-xs rounded-sm bg-surface-container-low border border-outline font-label text-label-sm uppercase text-on-surface-variant"
              >
                {tag}
              </span>
            ))}
          </div>

          <span className="font-label text-label-md uppercase text-primary tabular-nums">
            {project.year}
          </span>
        </div>

        {/* Core Copy, Metrics & Video Demo Exhibit */}
        <div className="p-gutter-lg lg:p-gutter-xl">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-xl items-start">
            <div className="xl:col-span-7">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                {project.title}
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant mt-gutter-sm max-w-prose text-pretty">
                {project.description}
              </p>

              {/* 4-Cell Specular Metrics Strip */}
              <div className="mt-gutter-lg grid grid-cols-1 sm:grid-cols-2 border border-outline rounded-sm bg-surface overflow-hidden">
                {project.metrics.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`p-gutter-md ${
                      idx < 2 ? 'border-b border-outline' : ''
                    } ${idx % 2 === 0 ? 'sm:border-r border-outline' : ''}`}
                  >
                    <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                      {metric.label}
                    </span>
                    <span className="font-title text-title-md text-primary block mt-gutter-xs tabular-nums">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="xl:col-span-5">
              <div className="rounded-md overflow-hidden border border-outline-strong bg-surface">
                <VideoDemoPlayer
                  youtubeId={project.youtubeId}
                  title={project.title}
                  duration={project.demoDuration}
                />
              </div>
            </div>
          </div>

          {/* Tech Stack Badges + Interactive Toggle & Repo Link */}
          <div className="mt-gutter-lg pt-gutter-lg border-t border-outline flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap gap-gutter-xs">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-gutter-sm py-gutter-xs rounded-sm bg-surface-container border border-outline-strong font-label text-label-sm uppercase text-on-surface"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <motion.button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                whileTap={TAP_SCALE}
                transition={TAP_TRANSITION}
                onClick={() => setIsOpen((prev) => !prev)}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  {project.toggleIcon}
                </span>
                <span>{project.toggleLabel}</span>
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  {isOpen ? 'expand_less' : 'expand_more'}
                </span>
              </motion.button>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-sm bg-surface-container text-on-surface border border-outline-strong font-label text-label-lg uppercase hover:border-primary hover:text-primary transition-colors"
              >
                <span>GitHub Repo</span>
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  arrow_outward
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Collapsible Architecture / System Overview Schematic */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={panelId}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: MECHANICAL_EASE }}
              className="overflow-hidden border-t border-outline bg-surface"
            >
              <div className="p-gutter-lg lg:p-gutter-xl">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-md border-b border-outline">
                  <span className="font-label text-label-md uppercase text-primary">
                    {project.panelHeader}
                  </span>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant tabular-nums">
                    {project.panelFlow}
                  </span>
                </div>

                <ol className="mt-gutter-lg grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-gutter-md">
                  {project.stages.map((stage) => (
                    <li
                      key={stage.step}
                      className="p-gutter-md rounded-md bg-surface-container-low border border-outline-strong flex flex-col justify-between gap-gutter-sm"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-gutter-xs pb-gutter-sm border-b border-outline">
                          <span className="font-label text-label-sm uppercase text-primary tabular-nums">
                            {stage.step}
                          </span>
                          <span className="font-label text-label-sm uppercase text-on-surface-variant tabular-nums">
                            [{stage.index}]
                          </span>
                        </div>
                        <h3 className="font-title text-title-md text-on-surface mt-gutter-sm">
                          {stage.title}
                        </h3>
                      </div>
                      <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                        {stage.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export default function ProjectsPage() {
  const repoCount = String(CASE_STUDIES.length).padStart(2, '0');

  return (
    <div className="flex-1 flex flex-col">
      {/* Header Band */}
      <section className="border-b border-outline p-gutter-lg lg:p-gutter-xl hero-aura">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-md uppercase text-primary block mb-gutter-xs">
              [02] ENGINEERING ARCHIVE
            </span>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Shipped Projects
            </h1>
            <p className="font-body text-body-md text-on-surface-variant mt-gutter-xs max-w-prose">
              Flagship machine learning, security, and full-stack systems engineered end-to-end.
            </p>
          </div>

          <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-surface-container border border-outline-strong font-label text-label-sm uppercase text-on-surface-variant self-start md:self-auto tabular-nums">
            <span
              className="w-2 h-2 rounded-full bg-primary inline-block"
              aria-hidden="true"
            />
            <span>{repoCount} REPOSITORIES</span>
          </span>
        </div>
      </section>

      {/* Two Full-Width Double-Bezel Case Study Cards + Slim In-Progress Card */}
      <section className="flex-1 p-gutter-lg lg:p-gutter-xl space-y-gutter-xl">
        {CASE_STUDIES.map((project, index) => (
          <CaseStudyCard key={project.id} project={project} index={index} />
        ))}

        {/* Slim Dashed-Border Next Build Card */}
        <motion.div
          {...SCROLL_REVEAL}
          className="px-gutter-lg py-gutter-md rounded-md border border-dashed border-outline bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
        >
          <div>
            <span className="font-label text-label-sm uppercase text-primary block tabular-nums">
              [03] IN PROGRESS // NEXT BUILD
            </span>
            <p className="font-body text-body-md text-on-surface-variant mt-gutter-xs">
              More AI &amp; systems projects currently in development — follow along on GitHub
            </p>
          </div>

          <a
            href="https://github.com/sethan-hash"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-sm bg-surface-container border border-outline-strong font-label text-label-md uppercase text-on-surface hover:border-primary hover:text-primary transition-colors self-start sm:self-auto shrink-0"
          >
            <span>github.com/sethan-hash</span>
            <span
              className="material-symbols-outlined text-body-md"
              aria-hidden="true"
            >
              arrow_outward
            </span>
          </a>
        </motion.div>
      </section>
    </div>
  );
}
