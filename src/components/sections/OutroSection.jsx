import { OUTRO_DATA } from '../../data/cyberfictionData';

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
    </svg>
  );
}

export default function OutroSection() {
  return (
    <footer
      id="footer"
      className="cf-cv-auto relative z-40 w-full overflow-hidden bg-gradient-to-br from-brand-darkStudioStart via-brand-darkStudioMid to-brand-darkStudioEnd text-content-primary pt-6 sm:pt-10 pb-10 sm:pb-12"
    >
      <div className="mx-auto flex max-w-[1500px] flex-col items-center px-5 sm:px-10 text-center">
        {/* Social pill links */}
        <ul className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {OUTRO_DATA.links.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="inline-flex min-w-[7.5rem] sm:min-w-[8.5rem] items-center justify-center rounded-full border border-white/35 px-6 py-2 cf-eyebrow text-content-primary/90 transition-all duration-200 hover:border-white hover:bg-white hover:text-brand-pureBlack"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Giant outlined italic display statement */}
        <h2 className="mt-12 sm:mt-16 text-5xl md:text-[10vw]  italic text-stroke-white-thin select-none">
          {OUTRO_DATA.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>

        {/* Mail icon + copyright */}
        <div className="mt-14 sm:mt-20 flex flex-col items-center gap-2.5">
          <a
            href="#hero"
            aria-label="Contact CyberFiction / Back to top"
            className="text-content-primary transition-opacity hover:opacity-75"
          >
            <MailIcon />
          </a>
          <p className="cf-eyebrow text-content-primary/75">
            {OUTRO_DATA.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
