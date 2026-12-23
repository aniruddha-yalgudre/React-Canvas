import { HAVE_FUN_DATA } from '../../data/cyberfictionData';
import BilingualCopy from '../common/BilingualCopy';

export default function HaveFunSection() {
  return (
    <section
      id="have-fun"
      className="relative z-30 min-h-[100dvh] w-full flex items-center py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-20">
        <div className="flex min-h-[65dvh] flex-col justify-between gap-14 md:flex-row md:items-stretch">
          {/* Top-left heading */}
          <div className="self-start max-w-lg rounded-2xl bg-brand-canvasDark/55 p-5 backdrop-blur-sm md:bg-transparent md:p-0 md:backdrop-blur-none">
            <h3 className="cf-eyebrow text-content-primary/75">
              {HAVE_FUN_DATA.eyebrow}
            </h3>
            <h2 className="mt-4 sm:mt-5 cf-heading-md text-content-primary">
              {HAVE_FUN_DATA.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>

          {/* Bottom-right bilingual manifesto */}
          <div className="self-end max-w-xl rounded-2xl bg-brand-canvasDark/65 p-5 backdrop-blur-sm md:bg-transparent md:p-0 md:backdrop-blur-none">
            <BilingualCopy
              bodyEn={HAVE_FUN_DATA.bodyEn}
              bodyKr={HAVE_FUN_DATA.bodyKr}
              align="right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
