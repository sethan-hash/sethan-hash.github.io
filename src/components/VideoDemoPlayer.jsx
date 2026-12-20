import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TAP_SCALE, TAP_TRANSITION } from '../utils/motion';

export default function VideoDemoPlayer({
  youtubeId = '',
  title = 'Project',
  duration = '',
  telemetryLines = [],
  className = '',
}) {
  const cleanId = typeof youtubeId === 'string' ? youtubeId.trim() : '';
  const hasVideo = cleanId.length > 0;

  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbVariant, setThumbVariant] = useState('maxresdefault');

  useEffect(() => {
    setIsPlaying(false);
    setThumbVariant('maxresdefault');
  }, [cleanId]);

  const handleFallbackThumbnail = () => {
    setThumbVariant((prev) => (prev === 'maxresdefault' ? 'hqdefault' : prev));
  };

  if (!hasVideo) {
    return (
      <div
        className={`relative w-full aspect-video overflow-hidden bg-surface select-none ${className}`}
      >
        <div
          className="absolute inset-0 p-gutter-md flex flex-col justify-center gap-gutter-sm hero-aura opacity-85"
          aria-hidden="true"
        >
          {telemetryLines.map((line) => (
            <div
              key={line}
              className="px-gutter-sm py-gutter-xs rounded-sm border bg-surface-container-low/80 border-outline font-label text-label-sm uppercase text-on-surface-variant/60"
            >
              {line}
            </div>
          ))}
        </div>

        <div className="absolute inset-0 bg-surface/55 flex flex-col justify-between p-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="px-gutter-sm py-gutter-xs rounded-sm bg-surface/90 border border-outline-strong font-label text-label-sm uppercase text-on-surface-variant tabular-nums">
              {duration || 'PENDING'}
            </span>
            <span className="px-gutter-sm py-gutter-xs rounded-sm bg-surface/90 border border-outline-strong font-label text-label-sm uppercase text-on-surface-variant">
              DEMO LINK PENDING
            </span>
          </div>

          <div className="flex items-center justify-center">
            <div className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-surface-container/95 border border-outline-strong font-label text-label-md uppercase text-on-surface-variant">
              <span
                className="material-symbols-outlined text-title-md text-primary"
                aria-hidden="true"
              >
                videocam_off
              </span>
              <span>DEMO LINK PENDING</span>
            </div>
          </div>

          <div className="w-full flex items-center gap-gutter-sm">
            <div className="flex-1 h-1.5 bg-surface-container rounded-full overflow-hidden border border-outline">
              <div className="h-full w-0 bg-primary" />
            </div>
            <span className="font-label text-label-sm uppercase text-on-surface-variant tabular-nums">
              STANDBY
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (isPlaying) {
    return (
      <div className={`w-full overflow-hidden bg-surface ${className}`}>
        <div className="relative w-full aspect-video bg-surface">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${cleanId}?autoplay=1&rel=0&modestbranding=1`}
            title={`${title} — Video Demo`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>
        <div className="px-gutter-md py-gutter-xs bg-surface-container border-t border-outline flex items-center justify-between gap-gutter-sm">
          <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase text-primary tabular-nums">
            <span
              className="w-1.5 h-1.5 rounded-full bg-primary inline-block"
              aria-hidden="true"
            />
            <span>PLAYING DEMO</span>
          </span>
          <a
            href={`https://youtu.be/${cleanId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase text-on-surface-variant hover:text-primary transition-colors"
          >
            <span>Watch on YouTube</span>
            <span
              className="material-symbols-outlined text-body-sm"
              aria-hidden="true"
            >
              arrow_outward
            </span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => setIsPlaying(true)}
      className={`group/player relative w-full aspect-video overflow-hidden bg-surface cursor-pointer ${className}`}
    >
      <img
        src={`https://img.youtube.com/vi/${cleanId}/${thumbVariant}.jpg`}
        alt={`${title} video demo thumbnail`}
        loading="lazy"
        onError={handleFallbackThumbnail}
        onLoad={(event) => {
          if (
            thumbVariant === 'maxresdefault' &&
            event.currentTarget.naturalWidth <= 120
          ) {
            handleFallbackThumbnail();
          }
        }}
        className="w-full h-full object-cover opacity-65 group-hover/player:opacity-80 transition-opacity duration-200"
      />

      {/* Dark-Amber HUD Controls Overlay */}
      <div className="absolute inset-0 bg-surface/45 flex flex-col justify-between p-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="px-gutter-sm py-gutter-xs rounded-sm bg-surface/90 border border-outline-strong font-label text-label-sm uppercase text-on-surface tabular-nums">
            {duration || 'LIVE DEMO'}
          </span>
          <span className="px-gutter-sm py-gutter-xs rounded-sm bg-surface/90 border border-outline-strong font-label text-label-sm uppercase text-primary">
            READY TO PLAY
          </span>
        </div>

        <div className="flex items-center justify-center">
          <motion.button
            type="button"
            aria-label={`Play ${title} video demo`}
            whileTap={TAP_SCALE}
            transition={TAP_TRANSITION}
            onClick={(event) => {
              event.stopPropagation();
              setIsPlaying(true);
            }}
            className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary font-label text-label-lg uppercase group-hover/player:bg-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              play_arrow
            </span>
            <span>Watch Demo</span>
          </motion.button>
        </div>

        <div className="w-full flex items-center gap-gutter-sm">
          <div className="flex-1 h-1.5 bg-surface-container rounded-full overflow-hidden border border-outline">
            <div className="h-full w-1/3 group-hover/player:w-1/2 bg-primary transition-all duration-200" />
          </div>
          <span className="font-label text-label-sm uppercase text-on-surface tabular-nums">
            HD
          </span>
        </div>
      </div>
    </div>
  );
}
