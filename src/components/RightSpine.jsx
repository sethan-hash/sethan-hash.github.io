import { EXTERNAL_LINKS } from '../data/navigation';

export default function RightSpine() {
  return (
    <aside className="hidden lg:flex flex-col justify-between border-l border-outline bg-surface-container-low sticky top-0 min-h-screen self-start p-gutter-lg">
      <div className="flex flex-col gap-gutter-lg">
        <div className="pb-gutter-md border-b border-outline">
          <span className="font-label text-label-sm uppercase text-on-surface-variant block">
            INDEX
          </span>
          <span className="font-label text-label-md uppercase text-on-surface block mt-gutter-xs">
            LINKS
          </span>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {EXTERNAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between font-label text-label-sm uppercase text-on-surface-variant hover:text-primary transition-colors"
            >
              <span>{link.label}</span>
              <span
                className="material-symbols-outlined text-body-md"
                aria-hidden="true"
              >
                arrow_outward
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="pt-gutter-md border-t border-outline">
        <span className="font-label text-label-sm uppercase text-on-surface-variant block">
          STATUS
        </span>
        <span className="font-label text-label-sm uppercase text-primary block mt-gutter-xs">
          ACTIVE
        </span>
      </div>
    </aside>
  );
}
