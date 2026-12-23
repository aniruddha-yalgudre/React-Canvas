import { AVATARS_DATA } from '../../data/cyberfictionData';

const SLIDER_PASSES = [0, 1];

export default function AvatarsSection() {
  return (
    <section
      id="avatars"
      className="cf-cv-auto relative z-40 w-full bg-gradient-to-br from-brand-studioStart via-brand-studioMid to-brand-studioEnd text-content-inverse pt-20 sm:pt-28 pb-0 overflow-hidden"
    >
      {/* Editorial header + two-column bilingual intro */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-20 text-center">
        <h3 className="cf-eyebrow text-content-inverse/70">
          {AVATARS_DATA.eyebrow}
        </h3>

        <h2 className="mt-5 sm:mt-7 cf-heading-lg text-content-inverse">
          {AVATARS_DATA.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>

        <div className="mx-auto mt-8 sm:mt-12 grid max-w-5xl grid-cols-1 gap-6 text-left md:grid-cols-2 md:gap-12">
          <p className="cf-body-en text-content-inverse/85">
            {AVATARS_DATA.bodyEn}
          </p>
          <p className="cf-body-kr text-content-inverse/80">
            {AVATARS_DATA.bodyKr}
          </p>
        </div>
      </div>

      {/* Continuous seamless infinite avatar marquee slider flush to bottom edge */}
      <div
        aria-label="CyberFiction digital avatars showcase slider"
        className="pause-on-hover relative mt-10 sm:mt-16 w-full overflow-hidden pt-6"
      >
        <div className="flex w-max items-end animate-marquee-slider will-change-transform">
          {SLIDER_PASSES.map((passIndex) => (
            <div
              key={passIndex}
              aria-hidden={passIndex > 0}
              className="flex shrink-0 items-end"
            >
              {AVATARS_DATA.avatars.map((avatar) => (
                <figure
                  key={`${passIndex}-${avatar.id}`}
                  className="group relative -ml-6 sm:-ml-10 lg:-ml-12 shrink-0"
                >
                  <img
                    src={avatar.src}
                    alt={avatar.alt}
                    width={400}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className="block h-56 w-56 sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-[24rem] lg:w-[24rem] object-contain object-bottom transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-105"
                  />
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
