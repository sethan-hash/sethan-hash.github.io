import { useOutletContext } from 'react-router-dom';
import {
  ABOUT_BIO,
  CERTIFICATIONS_AND_HACKATHONS,
  CODING_PROFILES,
  EDUCATION_TIMELINE,
  SKILLS_MATRIX,
} from '../data/portfolio';

export default function AboutPage() {
  const { openResume } = useOutletContext();

  return (
    <div className="flex-1 flex flex-col">
      {/* Header Band */}
      <section className="border-b border-outline p-gutter-lg lg:p-gutter-xl hero-aura">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-md uppercase text-primary block mb-gutter-xs">
              [03] PROFILE &amp; CREDENTIALS
            </span>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              About Sethan G
            </h1>
          </div>

          <span className="px-gutter-sm py-gutter-xs rounded-sm bg-surface-container border border-outline-strong font-label text-label-sm uppercase text-on-surface-variant self-start md:self-auto tabular-nums">
            VELLORE · SRIT B.TECH AI &amp; DS
          </span>
        </div>
      </section>

      {/* Bio Card Band (Double-Bezel + 4 Amber HUD Corner Reticles) */}
      <section className="border-b border-outline p-gutter-lg lg:p-gutter-xl">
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
            <div className="px-gutter-lg py-gutter-md bg-surface-container border-b border-outline flex flex-wrap items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-primary">
                ENGINEERING BIO // DOSSIER
              </span>
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                AI ENGINEERING &amp; CYBERSECURITY
              </span>
            </div>

            <div className="p-gutter-lg lg:p-gutter-xl grid grid-cols-1 xl:grid-cols-12 gap-gutter-xl items-center">
              <div className="xl:col-span-8 space-y-gutter-md">
                <h2 className="font-title text-title-lg text-on-surface text-balance">
                  {ABOUT_BIO.headline}
                </h2>
                <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                  {ABOUT_BIO.body}
                </p>
              </div>

              <div className="xl:col-span-4 rounded-sm border border-outline bg-surface divide-y divide-outline">
                {ABOUT_BIO.facts.map((fact) => (
                  <div key={fact.label} className="p-gutter-md">
                    <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                      {fact.label}
                    </span>
                    <span className="font-title text-body-md text-on-surface block mt-gutter-xs tabular-nums">
                      {fact.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Skills Matrix Band */}
      <section className="border-b border-outline p-gutter-lg lg:p-gutter-xl">
        <div className="pb-gutter-lg border-b border-outline">
          <span className="font-label text-label-md uppercase text-primary block mb-gutter-xs">
            TECHNICAL CAPABILITIES // SKILLS MATRIX
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Core Stack &amp; Tooling
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg pt-gutter-lg items-stretch">
          {SKILLS_MATRIX.map((group) => (
            <div
              key={group.title}
              className="rounded-md bg-surface-container-low border border-outline-strong flex flex-col"
            >
              <div className="p-gutter-lg border-b border-outline">
                <span className="font-label text-label-sm uppercase text-primary block">
                  {group.code}
                </span>
                <h3 className="font-title text-title-lg text-on-surface mt-gutter-xs">
                  {group.title}
                </h3>
              </div>

              <div className="p-gutter-lg flex flex-wrap gap-gutter-xs content-start">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-gutter-sm py-gutter-xs rounded-sm bg-surface-container border border-outline-strong font-label text-label-sm uppercase text-on-surface"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education Timeline Band */}
      <section className="border-b border-outline p-gutter-lg lg:p-gutter-xl">
        <div className="pb-gutter-lg border-b border-outline">
          <span className="font-label text-label-md uppercase text-primary block mb-gutter-xs">
            ACADEMIC LEDGER // TIMELINE
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Education Timeline
          </h2>
        </div>

        <ol className="relative mt-gutter-lg space-y-gutter-md border-l border-outline pl-gutter-lg ml-gutter-xs">
          {EDUCATION_TIMELINE.map((entry, idx) => (
            <li key={entry.id} className="relative">
              <span
                className={`absolute -left-[29px] top-6 w-2.5 h-2.5 rounded-full border ${
                  idx === 0
                    ? 'bg-primary border-primary'
                    : 'bg-surface border-outline-strong'
                }`}
                aria-hidden="true"
              />
              <div className="p-gutter-lg rounded-md bg-surface-container-low border border-outline-strong">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-md border-b border-outline">
                  <span className="font-label text-label-md uppercase text-primary tabular-nums">
                    {entry.period}
                  </span>
                  <span className="px-gutter-sm py-gutter-xs rounded-sm bg-surface-container border border-outline-strong font-label text-label-sm uppercase text-on-surface tabular-nums">
                    {entry.metric}
                  </span>
                </div>

                <h3 className="font-title text-title-lg text-on-surface mt-gutter-md">
                  {entry.institution}
                </h3>
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm mt-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {entry.program}
                  </span>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {entry.location}
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface-variant mt-gutter-sm text-pretty">
                  {entry.notes}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Certifications, Hackathons & Coding Profiles Strip + View Resume Button */}
      <section className="p-gutter-lg lg:p-gutter-xl bg-surface-container-low">
        <div className="pb-gutter-lg border-b border-outline">
          <span className="font-label text-label-md uppercase text-primary block mb-gutter-xs">
            CREDENTIALS &amp; COMPETITIVE PROFILES
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Certifications &amp; Coding Profiles
          </h2>
        </div>

        <div className="pt-gutter-lg">
          <div className="p-gutter-sm rounded-lg bg-surface-container border border-outline-strong">
            <div className="rounded-md overflow-hidden border border-outline bg-surface-container-low">
              {/* Credentials Row */}
              <div
                className={`grid grid-cols-1 ${
                  CERTIFICATIONS_AND_HACKATHONS.length >= 3
                    ? 'lg:grid-cols-3'
                    : CERTIFICATIONS_AND_HACKATHONS.length === 2
                      ? 'md:grid-cols-2'
                      : ''
                } border-b border-outline`}
              >
                {CERTIFICATIONS_AND_HACKATHONS.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`p-gutter-lg ${
                      idx < CERTIFICATIONS_AND_HACKATHONS.length - 1
                        ? CERTIFICATIONS_AND_HACKATHONS.length >= 3
                          ? 'border-b lg:border-b-0 lg:border-r border-outline'
                          : 'border-b md:border-b-0 md:border-r border-outline'
                        : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-outline">
                      <span className="font-label text-label-md uppercase text-primary">
                        {item.tagLeft}
                      </span>
                      <span className="font-label text-label-sm uppercase text-on-surface-variant">
                        {item.tagRight}
                      </span>
                    </div>
                    <h3 className="font-title text-title-lg text-on-surface mt-gutter-md">
                      {item.title}
                    </h3>
                    <span className="font-label text-label-sm uppercase text-on-surface-variant block mt-gutter-xs">
                      {item.subtitle}
                    </span>
                    <ul className="mt-gutter-md space-y-gutter-xs font-body text-body-md text-on-surface-variant list-disc pl-gutter-lg">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Coding Profiles & Global Resume Modal Action Bar */}
              <div className="p-gutter-lg bg-surface-container flex flex-col xl:flex-row xl:items-center justify-between gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant mr-gutter-xs">
                    CODING PROFILES:
                  </span>
                  {CODING_PROFILES.map((profile) => (
                    <a
                      key={profile.label}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-sm bg-surface-container-low text-on-surface border border-outline-strong font-label text-label-md uppercase hover:border-primary hover:text-primary transition-colors"
                    >
                      <span>{profile.label}</span>
                      <span
                        className="material-symbols-outlined text-body-md"
                        aria-hidden="true"
                      >
                        arrow_outward
                      </span>
                    </a>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={openResume}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-primary-hover transition-colors self-start xl:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    description
                  </span>
                  <span>View Resume</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
