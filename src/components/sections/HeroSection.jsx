import { HERO_DATA } from '../../data/cyberfictionData';

const MARQUEE_REPEATS = [0, 1, 2];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-between pt-20 sm:pt-24 pb-20 sm:pb-24"
    >
      {/* Background giant running headline (sits behind sticky 3D cyborg canvas at z-10) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[20%] sm:top-[24%] z-10 flex overflow-hidden whitespace-nowrap select-none"
      >
        {MARQUEE_REPEATS.map((idx) => (
          <div
            key={idx}
            className="flex shrink-0 items-center animate-marquee-left-fast"
          >
            <h1 className="cf-hero-marquee text-content-primary pr-10">
              <strong className="font-bold">cyber</strong>
              fiction* the{' '}
              <i className="font-bold not-italic md:italic">real</i>{' '}
              <span className="text-stroke-white">story</span> in the{' '}
              <span className="text-stroke-white italic">metaverse</span>.
            </h1>
          </div>
        ))}
      </div>

      {/* Top spacer so headline & character breathe */}
      <div className="h-12 sm:h-24" />

      {/* Foreground subtext (above canvas at z-30) */}
      <div className="relative z-30 mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-20 mt-auto">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md rounded-xl bg-brand-canvasDark/55 p-3.5 backdrop-blur-sm md:bg-transparent md:p-0 md:backdrop-blur-none">
            <p className="cf-body-en text-content-primary/90">
              {HERO_DATA.subtextEn}
            </p>
          </div>

          <div className="max-w-md flex flex-col gap-3 md:items-end md:text-right rounded-xl bg-brand-canvasDark/55 p-3.5 backdrop-blur-sm md:bg-transparent md:p-0 md:backdrop-blur-none">
            <p className="cf-body-kr text-content-primary/85">
              {HERO_DATA.subtextKr}
            </p>
            <a
              href="#keyword"
              className="inline-flex items-center gap-2 cf-eyebrow font-bold text-content-primary hover:text-brand-cyan transition-colors"
            >
              <span>{HERO_DATA.scrollPrompt}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
