/* eslint-disable react/prop-types */
import { COMMUNITY_DATA } from '../../data/cyberfictionData';

const MARQUEE_STRIP_ITEMS = [0, 1, 2];

function MarqueeStrip({ reverse = false }) {
  return (
    <div
      aria-hidden="true"
      className="flex w-full overflow-hidden whitespace-nowrap select-none"
    >
      {MARQUEE_STRIP_ITEMS.map((group) => (
        <div
          key={group}
          className={`flex shrink-0 items-center ${
            reverse ? 'cf-marquee-right' : 'cf-marquee-left'
          }`}
        >
          <p className="cf-marquee-text text-stroke-white-thin pr-8">
            {COMMUNITY_DATA.marqueeText}
          </p>
          <p className="cf-marquee-text text-stroke-white-thin pr-8">
            {COMMUNITY_DATA.marqueeText}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function CommunitySection() {
  const { founder } = COMMUNITY_DATA;

  return (
    <section
      id="community"
      className="cf-cv-auto relative z-40 w-full overflow-hidden bg-gradient-to-br from-brand-darkStudioStart via-brand-darkStudioMid to-brand-darkStudioEnd text-content-primary pt-24 sm:pt-32 pb-20 sm:pb-28"
    >
      {/* Header */}
      <div className="mx-auto max-w-4xl px-5 sm:px-10 text-center">
        <h2 className="cf-heading-lg text-content-primary">
          {COMMUNITY_DATA.title}
        </h2>
        <p className="mt-4 cf-eyebrow text-content-primary/75">
          {COMMUNITY_DATA.subtitle}
        </p>
      </div>

      {/* 3 opposing outlined marquee lines behind Founder portrait */}
      <div className="relative mt-10 sm:mt-14">
        <div className="space-y-1 sm:space-y-2 pointer-events-none">
          <MarqueeStrip />
          <MarqueeStrip reverse />
          <MarqueeStrip />
        </div>

        {/* Founder portrait overlaid cleanly across center of the 3 marquee lines */}
        <div className="relative z-10 -mt-36 sm:-mt-56 lg:-mt-[20.5rem] mx-auto max-w-xl px-5 text-center">
          <div className="mx-auto w-56 sm:w-72 lg:w-[32rem]">
            <img
              src={founder.image}
              alt={founder.name}
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.6)]"
            />
          </div>

          <div className="mt-4 sm:mt-6 space-y-2.5">
            <h3 className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-wider text-content-primary">
              {founder.name}
            </h3>
            <p className="cf-eyebrow text-content-primary/70">
              {founder.role}
            </p>
            <p className="pt-2 cf-body-en text-content-primary/85">
              {founder.quoteEn}
            </p>
            <p className="cf-body-kr text-content-primary/75">
              {founder.quoteKr}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
