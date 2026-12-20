import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PROFILE } from '../../data/portfolio';
import HudReticles from '../HudReticles';
import {
  HERO_CONTAINER_VARIANTS,
  HERO_ITEM_VARIANTS,
  TAP_SCALE,
  TAP_TRANSITION,
} from '../../utils/motion';

export default function HeroBand({ isCopied, onCopyEmail }) {
  const [avatarLoaded, setAvatarLoaded] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section
      id="intro"
      className="relative border-b border-outline px-gutter-lg lg:px-gutter-xl py-gutter-xl hero-aura"
    >
      <motion.div
        variants={HERO_CONTAINER_VARIANTS}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-xl items-center"
      >
        {/* Left Column: Display Statement + Dual Action Tiles */}
        <div className="xl:col-span-7 flex flex-col gap-gutter-lg">
          <motion.div
            variants={HERO_ITEM_VARIANTS}
            className="inline-flex items-center gap-gutter-sm self-start px-gutter-sm py-gutter-xs rounded-full bg-surface-container border border-outline-strong"
          >
            <span className="font-label text-label-sm uppercase text-primary">[01]</span>
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              {PROFILE.heroBadge}
            </span>
          </motion.div>

          <motion.h1
            variants={HERO_ITEM_VARIANTS}
            className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance"
          >
            AI &amp; Data Science student building{' '}
            <span className="text-primary">practical Python tools</span> and reliable systems.
          </motion.h1>

          <motion.p
            variants={HERO_ITEM_VARIANTS}
            className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty"
          >
            {PROFILE.heroSubtext}
          </motion.p>

          {/* Dual High-Contrast Action Tiles */}
          <motion.div
            variants={HERO_ITEM_VARIANTS}
            className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs"
          >
            <motion.div whileTap={TAP_SCALE} transition={TAP_TRANSITION}>
              <Link
                to="/projects"
                className="group p-gutter-md rounded-md bg-primary text-on-primary flex items-center justify-between hover:bg-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div>
                  <span className="font-label text-label-sm uppercase block opacity-80">
                    EXPLORE BUILDS
                  </span>
                  <span className="font-title text-title-md block mt-gutter-xs">
                    Inspect Shipped Projects
                  </span>
                </div>
                <span
                  className="material-symbols-outlined text-headline-lg transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </Link>
            </motion.div>

            <motion.button
              id="hero-copy-email-btn"
              type="button"
              onClick={onCopyEmail}
              whileTap={TAP_SCALE}
              transition={TAP_TRANSITION}
              className="text-left p-gutter-md rounded-md bg-surface-container border border-outline-strong text-on-surface flex items-center justify-between hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div>
                <span
                  className={`font-label text-label-sm uppercase block ${
                    isCopied ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {isCopied ? 'EMAIL COPIED' : 'DIRECT CONTACT'}
                </span>
                <span className="font-title text-title-md block mt-gutter-xs">
                  Copy {PROFILE.email}
                </span>
              </div>
              <span
                className="material-symbols-outlined text-title-lg text-primary"
                aria-hidden="true"
              >
                {isCopied ? 'check' : 'content_copy'}
              </span>
            </motion.button>
          </motion.div>
        </div>

        {/* Right Column: Double-Bezel Dark Chrome HUD Exhibit with 4 Amber Corner Reticles */}
        <motion.div variants={HERO_ITEM_VARIANTS} className="xl:col-span-5">
          <div className="group relative p-gutter-sm rounded-lg bg-surface-container border border-outline-strong hover:border-primary/70 transition-all duration-200">
            <HudReticles />

            <div className="rounded-md overflow-hidden border border-outline bg-surface-container-low">
              {/* Portrait Frame with Automatic Dark Monogram Fallback ("SG") */}
              <div className="relative w-full h-60 overflow-hidden border-b border-outline bg-surface flex items-center justify-center hero-aura">
                <div className="flex flex-col items-center justify-center gap-gutter-sm select-none">
                  <div className="w-20 h-20 rounded-md bg-surface-container border border-outline-strong flex items-center justify-center">
                    <span className="font-display text-headline-lg text-primary tracking-tight">
                      {PROFILE.monogram}
                    </span>
                  </div>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    SETHAN G // AI &amp; DS
                  </span>
                </div>

                {!avatarFailed && (
                  <img
                    src={PROFILE.avatarPath}
                    alt={`${PROFILE.name} — AI & Data Science engineer portrait`}
                    onLoad={() => setAvatarLoaded(true)}
                    onError={() => setAvatarFailed(true)}
                    className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-150 ${
                      avatarLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                )}
              </div>

              {/* 2x2 Specular Credential Grid */}
              <div className="grid grid-cols-2">
                {PROFILE.credentialsGrid.map((item, index) => (
                  <div
                    key={item.label}
                    className={`p-gutter-md ${
                      index < 2 ? 'border-b border-outline' : ''
                    } ${index % 2 === 0 ? 'border-r border-outline' : ''}`}
                  >
                    <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                      {item.label}
                    </span>
                    <span
                      className={`${
                        item.isAccent
                          ? 'font-label text-label-sm uppercase text-primary'
                          : 'font-title text-body-md text-on-surface'
                      } block mt-gutter-xs ${item.tabular ? 'tabular-nums' : ''}`}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
