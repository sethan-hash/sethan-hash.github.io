import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FEATURED_PROJECTS } from '../../data/portfolio';
import {
  MECHANICAL_EASE,
  SCROLL_REVEAL,
  TAP_SCALE,
  TAP_TRANSITION,
} from '../../utils/motion';

function ProjectDemoCard({ project, index }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.28, delay: index * 0.06, ease: MECHANICAL_EASE }}
      className="relative p-gutter-sm rounded-lg bg-surface-container border border-outline-strong hover:border-primary/60 transition-colors duration-200 flex flex-col h-full"
    >
      <div className="rounded-md overflow-hidden border border-outline bg-surface-container-low flex flex-col flex-1 justify-between">
        <div>
          {/* Interactive Demo Preview Frame */}
          <div className="relative w-full aspect-video overflow-hidden border-b border-outline bg-surface">
            {/* Nocturnal Pipeline Telemetry Backdrop */}
            <div
              className="absolute inset-0 p-gutter-md flex flex-col justify-center gap-gutter-sm hero-aura opacity-90 select-none"
              aria-hidden="true"
            >
              {project.telemetryLines.map((line, lineIndex) => (
                <div
                  key={line}
                  className={`px-gutter-sm py-gutter-xs rounded-sm border font-label text-label-sm uppercase transition-colors ${
                    isPlaying && lineIndex === 1
                      ? 'bg-surface-container border-primary text-primary'
                      : 'bg-surface-container-low/80 border-outline text-on-surface-variant/70'
                  }`}
                >
                  {line}
                </div>
              ))}
            </div>

            {/* Interactive Controls Overlay */}
            <div className="absolute inset-0 bg-surface/40 flex flex-col justify-between p-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="px-gutter-sm py-gutter-xs rounded-sm bg-surface/90 border border-outline-strong font-label text-label-sm uppercase text-on-surface tabular-nums">
                  {project.demoTag}
                </span>
                <span className="px-gutter-sm py-gutter-xs rounded-sm bg-surface/90 border border-outline-strong font-label text-label-sm uppercase text-primary">
                  {isPlaying ? 'PLAYING DEMO' : 'READY TO PLAY'}
                </span>
              </div>

              <div className="flex items-center justify-center">
                <motion.button
                  type="button"
                  aria-label={`${isPlaying ? 'Pause' : 'Play'} ${project.title} demo preview`}
                  aria-pressed={isPlaying}
                  whileTap={TAP_SCALE}
                  transition={TAP_TRANSITION}
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    {isPlaying ? 'pause' : 'play_arrow'}
                  </span>
                  <span>{isPlaying ? 'Pause Demo' : 'Watch Demo'}</span>
                </motion.button>
              </div>

              {/* Scrubber Bar */}
              <div className="w-full flex items-center gap-gutter-sm">
                <div className="flex-1 h-1.5 bg-surface-container rounded-full overflow-hidden border border-outline">
                  <div
                    className={`h-full bg-primary transition-all duration-300 ${
                      isPlaying ? 'w-3/4' : project.initialProgressClass
                    }`}
                  />
                </div>
                <span className="font-label text-label-sm uppercase text-on-surface tabular-nums">
                  HD
                </span>
              </div>
            </div>
          </div>

          {/* Project Copy & Stack */}
          <div className="p-gutter-lg">
            <div className="flex items-center justify-between gap-gutter-md">
              <h3 className="font-title text-title-lg text-on-surface">
                {project.title}
              </h3>
              <span className="font-label text-label-md uppercase text-primary tabular-nums shrink-0">
                {project.year}
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant mt-gutter-sm text-pretty">
              {project.description}
            </p>

            {project.highlights && (
              <ul className="mt-gutter-md space-y-gutter-xs font-body text-body-sm text-on-surface-variant list-disc pl-gutter-lg">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}

            <div className="mt-gutter-md pt-gutter-md border-t border-outline">
              <span className="font-label text-label-sm uppercase text-on-surface-variant block mb-gutter-sm">
                TECH STACK
              </span>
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
            </div>
          </div>
        </div>

        <footer className="px-gutter-lg py-gutter-md bg-surface-container border-t border-outline flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-on-surface-variant">
            {project.code}
          </span>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg uppercase text-primary hover:underline"
          >
            <span>GitHub Repo</span>
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              arrow_outward
            </span>
          </a>
        </footer>
      </div>
    </motion.article>
  );
}

export default function FeaturedProjectsBand() {
  return (
    <section id="projects" className="border-b border-outline p-gutter-lg lg:p-gutter-xl">
      <motion.div
        {...SCROLL_REVEAL}
        className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md pb-gutter-lg border-b border-outline"
      >
        <div>
          <span className="font-label text-label-md uppercase text-primary block mb-gutter-xs">
            [02] SELECTED SYSTEMS &amp; DEMOS
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Featured Projects
          </h2>
        </div>

        <Link
          to="/projects"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-sm bg-surface-container border border-outline-strong font-label text-label-md uppercase text-on-surface hover:border-primary hover:text-primary transition-colors self-start md:self-auto"
        >
          <span>View Deep Dives</span>
          <span
            className="material-symbols-outlined text-title-md"
            aria-hidden="true"
          >
            arrow_forward
          </span>
        </Link>
      </motion.div>

      {/* 2-Column Equal-Height Project Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl pt-gutter-lg items-stretch">
        {FEATURED_PROJECTS.map((project, index) => (
          <ProjectDemoCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
