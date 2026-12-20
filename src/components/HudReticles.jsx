export default function HudReticles() {
  return (
    <>
      <span
        className="absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-primary pointer-events-none transition-all duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
      <span
        className="absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-primary pointer-events-none transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
      <span
        className="absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-primary pointer-events-none transition-all duration-200 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
        aria-hidden="true"
      />
      <span
        className="absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-primary pointer-events-none transition-all duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
        aria-hidden="true"
      />
    </>
  );
}
