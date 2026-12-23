import { ROADMAP_DATA } from '../../data/cyberfictionData';

export default function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="cf-cv-auto relative z-40 w-full bg-surface-primary text-content-primary border-b-2 border-dashed border-brand-dashedBorder py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-20">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="cf-heading-lg text-content-primary">
            {ROADMAP_DATA.title}
          </h2>
          <p className="mt-4 cf-eyebrow text-content-primary/75">
            {ROADMAP_DATA.subtitle}
          </p>
        </div>

        {/* Responsive Roadmap Card Grid */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {ROADMAP_DATA.cards.map((card) => (
            <article
              key={card.id}
              className="group relative flex min-h-[13rem] flex-col justify-between rounded-xl bg-surface-card p-6 sm:p-7 text-content-inverse shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-medium tracking-widest text-content-muted">
                    {card.step}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-brand-canvasDark/20 transition-colors group-hover:bg-brand-cyan" />
                </div>

                <h3 className="mt-4 font-display text-lg sm:text-xl font-extrabold uppercase leading-snug tracking-tight text-content-inverse">
                  {card.title}
                </h3>
              </div>

              <div className="mt-6 space-y-1.5 border-t border-black/10 pt-4">
                <p className="cf-body-en text-content-inverse/80">
                  {card.descEn}
                </p>
                <p className="cf-body-kr text-content-muted">
                  {card.descKr}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
