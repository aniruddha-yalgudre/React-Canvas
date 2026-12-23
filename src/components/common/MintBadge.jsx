import { HERO_DATA } from '../../data/cyberfictionData';

export default function MintBadge() {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-8 z-50">
      <div className="group relative inline-flex items-center rounded-xl bg-surface-pill pl-12 sm:pl-14 pr-5 sm:pr-7 py-3 sm:py-3.5 shadow-2xl border border-white/10">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl"
        >
          <span className="block h-full w-full -translate-x-full bg-brand-cyan/25 transition-transform duration-300 ease-out group-hover:translate-x-0" />
        </span>

        <img
          src={HERO_DATA.mintBadge.image}
          alt="CyberFiction Mint Avatar"
          className="pointer-events-none absolute -left-3 sm:-left-4 bottom-0 h-16 w-16 sm:h-20 sm:w-20 object-contain object-bottom drop-shadow-lg"
          loading="eager"
        />

        <span className="relative z-10 inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-content-primary whitespace-nowrap">
          <span>{HERO_DATA.mintBadge.label}</span>
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </div>
  );
}
