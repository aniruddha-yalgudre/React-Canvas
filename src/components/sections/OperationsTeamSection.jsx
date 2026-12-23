import { OPERATIONS_TEAM_DATA } from '../../data/cyberfictionData';

export default function OperationsTeamSection() {
  return (
    <section
      id="operations-team"
      className="cf-cv-auto relative z-40 w-full bg-gradient-to-br from-brand-darkStudioStart via-brand-darkStudioMid to-brand-darkStudioEnd text-content-primary py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-20 flex flex-col items-center">
        {/* Top vertical hairline divider */}
        <div
          aria-hidden="true"
          className="h-20 sm:h-28 w-px bg-white/30 mb-14 sm:mb-20"
        />

        {/* Eyebrow & Headline */}
        <div className="text-center max-w-5xl">
          <h3 className="cf-eyebrow text-content-primary/70">
            {OPERATIONS_TEAM_DATA.eyebrow}
          </h3>

          <h2 className="mt-4 sm:mt-5 cf-heading-md text-content-primary">
            {OPERATIONS_TEAM_DATA.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </div>

        {/* Two-column bilingual body copy */}
        <div className="mt-8 sm:mt-10 grid w-full max-w-4xl grid-cols-1 gap-6 text-left md:grid-cols-2 md:gap-12">
          <p className="cf-body-en text-content-primary/85">
            {OPERATIONS_TEAM_DATA.bodyEn}
          </p>
          <p className="cf-body-kr text-content-primary/80">
            {OPERATIONS_TEAM_DATA.bodyKr}
          </p>
        </div>

        {/* Bottom vertical hairline divider */}
        <div
          aria-hidden="true"
          className="h-20 sm:h-28 w-px bg-white/30 mt-14 sm:mt-20"
        />
      </div>
    </section>
  );
}
