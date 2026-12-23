import { KEYWORD_DATA } from '../../data/cyberfictionData';

export default function KeywordSection() {
  return (
    <section
      id="keyword"
      className="relative z-30 min-h-[100dvh] w-full flex items-center py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-20">
        <div className="flex min-h-[65dvh] flex-col justify-between gap-14 md:flex-row md:items-stretch">
          {/* Top-left block */}
          <div className="self-start max-w-xl rounded-2xl bg-brand-canvasDark/55 p-5 backdrop-blur-sm md:bg-transparent md:p-0 md:backdrop-blur-none">
            <h3 className="cf-eyebrow text-content-primary/75">
              {KEYWORD_DATA.eyebrowLeft}
            </h3>
            <h2 className="mt-4 sm:mt-5 cf-heading-md text-content-primary">
              {KEYWORD_DATA.headlineLeft.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>

          {/* Bottom-right block */}
          <div className="self-end text-left md:text-right max-w-xl rounded-2xl bg-brand-canvasDark/55 p-5 backdrop-blur-sm md:bg-transparent md:p-0 md:backdrop-blur-none">
            <h2 className="cf-heading-md text-content-primary">
              {KEYWORD_DATA.headlineRight.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <h3 className="mt-4 sm:mt-5 cf-eyebrow text-content-primary/75">
              {KEYWORD_DATA.eyebrowRight}
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
