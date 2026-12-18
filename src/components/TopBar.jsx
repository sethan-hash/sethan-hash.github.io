import { Link, NavLink } from 'react-router-dom';
import { CHAPTER_ROUTES, TOP_NAV_ROUTES } from '../data/navigation';

export default function TopBar({ onOpenResume }) {
  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline px-gutter-md lg:px-gutter-xl py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
      <div className="flex items-center gap-gutter-md">
        <Link to="/" className="font-title text-title-lg text-on-surface">
          Sethan G
        </Link>
        <span className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full border border-outline-strong bg-surface-container font-label text-label-sm uppercase text-on-surface">
          <span
            className="w-2 h-2 rounded-full bg-success inline-block"
            aria-hidden="true"
          />
          <span>Open for AI &amp; Security Roles</span>
        </span>
      </div>

      <nav aria-label="Primary navigation" className="flex items-center gap-gutter-lg">
        <div className="hidden md:flex items-center gap-gutter-lg">
          {TOP_NAV_ROUTES.map((route) => (
            <NavLink
              key={route.to}
              to={route.to}
              className={({ isActive }) =>
                isActive
                  ? 'font-label text-label-md uppercase text-primary transition-colors'
                  : 'font-label text-label-md uppercase text-on-surface-variant hover:text-on-surface transition-colors'
              }
            >
              {route.label}
            </NavLink>
          ))}
        </div>

        <button
          id="open-resume-btn"
          type="button"
          onClick={onOpenResume}
          className="inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          View Resume
        </button>
      </nav>

      {/* Mobile Chapter Bar */}
      <nav
        aria-label="Mobile chapter navigation"
        className="w-full flex lg:hidden items-center justify-between pt-gutter-sm border-t border-outline gap-gutter-xs overflow-x-auto"
      >
        {CHAPTER_ROUTES.map((route) => (
          <NavLink
            key={route.to}
            to={route.to}
            end={route.end}
            className={({ isActive }) =>
              isActive
                ? 'font-label text-label-sm uppercase px-gutter-sm py-gutter-xs rounded-sm bg-primary text-on-primary border border-primary tabular-nums whitespace-nowrap'
                : 'font-label text-label-sm uppercase px-gutter-sm py-gutter-xs rounded-sm border border-outline text-on-surface-variant hover:text-on-surface tabular-nums whitespace-nowrap transition-colors'
            }
          >
            {route.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
