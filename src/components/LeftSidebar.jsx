import { NavLink } from 'react-router-dom';
import { CHAPTER_ROUTES } from '../data/navigation';

export default function LeftSidebar() {
  return (
    <aside className="hidden lg:flex flex-col justify-between border-r border-outline bg-surface-container-low sticky top-0 min-h-screen self-start p-gutter-lg">
      <div className="flex flex-col gap-gutter-xl">
        <div className="pb-gutter-md border-b border-outline">
          <div className="flex items-center gap-gutter-xs">
            <span
              className="w-2 h-2 rounded-full bg-primary inline-block"
              aria-hidden="true"
            />
            <span className="font-label text-label-lg uppercase text-on-surface tabular-nums">
              SG // AI&amp;DS
            </span>
          </div>
          <span className="font-label text-label-sm uppercase text-on-surface-variant block mt-gutter-xs">
            PORTFOLIO
          </span>
        </div>

        <nav aria-label="Chapter navigation" className="flex flex-col gap-gutter-sm">
          {CHAPTER_ROUTES.map((route) => (
            <NavLink
              key={route.to}
              to={route.to}
              end={route.end}
              className={({ isActive }) =>
                isActive
                  ? 'flex items-center justify-between px-gutter-sm py-gutter-xs rounded-sm bg-surface-container border border-outline-strong text-on-surface font-label text-label-md uppercase'
                  : 'flex items-center justify-between px-gutter-sm py-gutter-xs rounded-sm border border-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label text-label-md uppercase transition-colors'
              }
            >
              {({ isActive }) => (
                <>
                  <span>{route.label}</span>
                  {isActive && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="pt-gutter-md border-t border-outline flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm uppercase text-on-surface-variant">
          TAMIL NADU, IN
        </span>
        <span className="font-label text-label-sm uppercase text-primary tabular-nums">
          B.TECH AI &amp; DS
        </span>
      </div>
    </aside>
  );
}
