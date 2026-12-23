import { NAVBAR_DATA } from '../../data/cyberfictionData';
import SocialIcon from '../common/SocialIcons';

export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none mix-blend-difference">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 sm:h-20 max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <a
          href="#hero"
          className="pointer-events-auto font-display text-lg sm:text-xl lg:text-2xl font-light uppercase tracking-tight text-white transition-opacity hover:opacity-75"
        >
          <strong className="font-extrabold">{NAVBAR_DATA.brandLead}</strong>
          {NAVBAR_DATA.brandTail}
        </a>

        <ul className="pointer-events-auto flex items-center gap-2.5 sm:gap-3.5">
          {NAVBAR_DATA.socials.map((social) => (
            <li key={social.id}>
              <a
                href={social.href}
                aria-label={social.label}
                className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white text-black transition-transform duration-200 hover:scale-110"
              >
                <SocialIcon name={social.id} className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
