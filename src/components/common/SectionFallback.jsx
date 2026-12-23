/* eslint-disable react/prop-types */
export default function SectionFallback({ label = 'Loading section...', light = false }) {
  return (
    <section
      className={`min-h-[60vh] w-full flex items-center justify-center px-6 py-20 ${
        light
          ? 'bg-surface-light text-content-inverse'
          : 'bg-surface-primary text-content-primary'
      }`}
      aria-busy="true"
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="h-2 w-24 rounded-full bg-brand-cyan/60 animate-pulse" />
        <p className="text-xs uppercase tracking-[0.25em] opacity-70">{label}</p>
      </div>
    </section>
  );
}
